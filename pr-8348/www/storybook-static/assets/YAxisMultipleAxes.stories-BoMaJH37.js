import{R as t}from"./iframe-BKzJYq-W.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CGcK6Uqy.js";import{R as l}from"./zIndexSlice-Bo2HlutJ.js";import{C as x}from"./ComposedChart-CRxZ08KA.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Cgnt8Jvx.js";import{L as a}from"./Line-DH57QIqM.js";import{X as c}from"./XAxis-ClXglpUg.js";import{T as g}from"./Tooltip-Diix3NJl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMyMRju.js";import"./get-CjriyByo.js";import"./Label-p7DKmrZY.js";import"./Text-CoT8R03C.js";import"./ZIndexLayer-Coegzvj5.js";import"./index-D7HQxCHJ.js";import"./index-C7W1XrGO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-7yx9JnvI.js";import"./redux-toolkit.esm-yiTYEzfK.js";import"./axisSelectors-x0CyuCal.js";import"./diverging-DNmHDIPB.js";import"./CartesianAxis-DAmhCyYu.js";import"./Layer-BNqmXayE.js";import"./types-XdbnUFTu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Csxlh0gh.js";import"./index-5_1aJCaG.js";import"./index-By8azwus.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BoOoUR1N.js";import"./index-Dh4j0vFA.js";import"./fillDefinitions-DqvVngQI.js";import"./CartesianChart-DMI0DzFd.js";import"./chartDataContext-N59Z5MLt.js";import"./CategoricalChart-DrhCS5wr.js";import"./dataEntryStyles-DmU12emx.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-54Nr-ctH.js";import"./useAnimationId-a5POhm6p.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-GEJkyR7D.js";import"./tooltipContext-D-sKB6uG.js";import"./ErrorBarContext-jN8iwbKI.js";import"./activeStyles-CPucStiH.js";import"./SetGraphicalItem-m30VPtuY.js";import"./getZIndexFromUnknown-Cq8K3Nnx.js";import"./useEffectiveDataKey-Dt60_L_z.js";import"./omit-DA4oMCxV.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-Cj3SnPsy.js";import"./Curve-Bwe5Djvl.js";import"./step-BvoKZ1li.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BQbBwss1.js";import"./Dot-vEdTa1kF.js";import"./Symbols-CMYGifwq.js";import"./symbol-BXQMNO4w.js";import"./getUniqPayload-ClZJbInU.js";import"./uniqBy-DGnWOrvI.js";import"./iteratee-CHfn29vD.js";import"./Cross-CnQpGkjh.js";import"./Sector-CwCdx4c4.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
