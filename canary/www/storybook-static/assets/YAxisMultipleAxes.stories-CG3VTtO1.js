import{R as t}from"./iframe-DZDrvK1Y.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-JbW6nS5I.js";import{R as l}from"./zIndexSlice-M9ttmtYv.js";import{C as x}from"./ComposedChart-DFT77fG0.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BN8HAzQk.js";import{L as a}from"./Line-CGauddV-.js";import{X as c}from"./XAxis-D7lev62a.js";import{T as g}from"./Tooltip-DeG1Q18b.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gZDdDty1.js";import"./get-DkFe6FfX.js";import"./Label-DdB4EfG3.js";import"./Text-Atd89saA.js";import"./ZIndexLayer-CTA7nHod.js";import"./index-DOAdxZIu.js";import"./index-CDhxNIcc.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-B_ptTlOF.js";import"./redux-toolkit.esm-DbR9P35n.js";import"./zoomAnimationRegistry-Dg4yrkfi.js";import"./renderedTicksSlice-Ciee5RmD.js";import"./index-BzggtNDS.js";import"./index-BsVsIUvO.js";import"./axisSelectors-DSyEGM1L.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BFhNJNHe.js";import"./tags-1ets24TJ.js";import"./Layer-QzFbAs49.js";import"./types-OF_kbAfo.js";import"./getTicks-Cr_BNLmP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-sJd4hLh1.js";import"./index-W3y_eYZb.js";import"./fillDefinitions-CMD7IYRc.js";import"./CartesianChart-O4Iez95R.js";import"./chartDataContext-Cca0MUUv.js";import"./CategoricalChart-CzmtS6_o.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D4dlx2Ib.js";import"./Rectangle-CfhT5wHi.js";import"./useAnimationId-DOo5RkaZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DG7Y5s1H.js";import"./tooltipContext-D585smKD.js";import"./ErrorBarContext-DbgmGpPB.js";import"./activeRowSelectors-BXrhG8wd.js";import"./activeStyles-BPmpmTie.js";import"./SetGraphicalItem-BE9nfXjJ.js";import"./getZIndexFromUnknown-HfOsQzsc.js";import"./useEffectiveDataKey-BUxooJfo.js";import"./Curve-3Fw4h0Gh.js";import"./step-87Npeaze.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BZlDUTis.js";import"./Dot-B781q8Oh.js";import"./Symbols-CgbP8c73.js";import"./symbol-hotfgpRx.js";import"./useIsDotOffScreen-DcgD8lsS.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-ClA__-xE.js";import"./Sector-GFRpETaq.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
