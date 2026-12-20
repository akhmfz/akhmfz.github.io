import profileImgLarge from '~/assets/profile-large.jpg';
import profileImgPlaceholder from '~/assets/profile-placeholder.jpg';
import profileImg from '~/assets/profile.jpg';
import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Heading } from '~/components/heading';
import { Image } from '~/components/image';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { Fragment, useState } from 'react';
import { media } from '~/utils/style';
import config from '~/config.json';
import styles from './profile.module.css';

const ProfileText = ({ visible, titleId, headingAs }) => (
  <Fragment>
    <Heading className={styles.title} data-visible={visible} level={3} as={headingAs} id={titleId}>
      <DecoderText text="Hi there" start={visible} delay={500} />
    </Heading>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I’m Akhmal, a Financial Management student at UNIDA Gontor and a Bank Indonesia
      scholarship recipient. I chair the university’s Islamic Investment Gallery, leading
      a 15-member team that runs capital-market literacy programs.
    </Text>
    <Text className={styles.description} data-visible={visible} size="l" as="p">
      I build research tools for Indonesian stocks, and my thesis studies how they reacted
      to MSCI’s 2026 free-float announcements. I’m looking for a 2027 internship in equity
      research, investment, or capital markets.
    </Text>
  </Fragment>
);

export const Profile = ({ id, visible, sectionRef, headingAs = 'h1' }) => {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.profile}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused} timeout={0}>
        {({ visible, nodeRef }) => (
          <div className={styles.content} ref={nodeRef}>
            <div className={styles.tag}>
              <div aria-hidden>
                <Divider
                  notchWidth="64px"
                  notchHeight="8px"
                  collapsed={!visible}
                  collapseDelay={1000}
                />
              </div>
              <Text className={styles.tagText} data-visible={visible} as="p">
                About me
              </Text>
            </div>
            <div className={`${styles.column} ${styles.textColumn}`}>
              <ProfileText visible={visible} titleId={titleId} headingAs={headingAs} />
            </div>
            <div className={`${styles.column} ${styles.imageColumn}`}>
              <div className={styles.image}>
                <Image
                  reveal
                  delay={100}
                  placeholder={profileImgPlaceholder}
                  srcSet={`${profileImg} 480w, ${profileImgLarge} 960w`}
                  width={960}
                  height={1280}
                  sizes={`(max-width: ${media.mobile}px) 100vw, 480px`}
                  alt="Muhammad Akhmal Fauzi Saefurohman"
                />
              </div>
            </div>
            <div className={styles.actions} data-visible={visible}>
              <Button secondary href={`mailto:${config.email}`} icon="send">
                Send me a message
              </Button>
              <Button
                secondary
                href={config.linkedin}
                icon="linkedin"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </Button>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
};
