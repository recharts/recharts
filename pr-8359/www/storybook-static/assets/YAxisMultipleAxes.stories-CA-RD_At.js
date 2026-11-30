import{R as t}from"./iframe-BQp9AnkL.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BntSr9kw.js";import{R as l}from"./zIndexSlice-D9wrM57n.js";import{C as x}from"./ComposedChart-CXmf4V0T.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Btxbb7fv.js";import{L as a}from"./Line-BZsWd-Go.js";import{X as c}from"./XAxis-BH-adoyq.js";import{T as g}from"./Tooltip-C_i2GXWz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fP7-2mji.js";import"./get-CjriyByo.js";import"./Label-oOM1mTcp.js";import"./Text-CAKUvfmy.js";import"./ZIndexLayer-jhG-fbGs.js";import"./index-ubZTHwgm.js";import"./index-bFkhS2nS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-T84K88Va.js";import"./redux-toolkit.esm-Cn35XGNh.js";import"./axisSelectors-1gXggY_X.js";import"./diverging-ydjON069.js";import"./CartesianAxis-ngxTJY09.js";import"./Layer-B_KOLTQx.js";import"./types-HXvmeqY9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-HTJnYnNE.js";import"./index-ZFQ6GX62.js";import"./index-C6Q9mS4C.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-1jly2IcK.js";import"./index-BiKaegDd.js";import"./fillDefinitions-I5u7OrRY.js";import"./CartesianChart-0nrbAMn1.js";import"./chartDataContext-u1zejJMd.js";import"./CategoricalChart-BLmneoUF.js";import"./dataEntryStyles-nxBiU6Af.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-VEb7PpYV.js";import"./useAnimationId-CJe5RVzJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dfv9rwr2.js";import"./tooltipContext-CAF5Xb9N.js";import"./ErrorBarContext-Cc4wkcU2.js";import"./activeStyles-BaH7o0-P.js";import"./SetGraphicalItem-DR6MrOz4.js";import"./getZIndexFromUnknown-BzwbwD_P.js";import"./useEffectiveDataKey-qqgjgFc2.js";import"./useZoomAwareAnimation-CafkW3ix.js";import"./omit-BlAP8aSY.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-Bjxq3hxO.js";import"./Curve-7NGs_5Ch.js";import"./step-DAGsje_C.js";import"./path-BBMZd4YL.js";import"./ActivePoints-yAday5S7.js";import"./Dot-C_Cpc8Y-.js";import"./Symbols-2CTdILp9.js";import"./symbol-Dh55Irfr.js";import"./getUniqPayload-BUJvwAcY.js";import"./uniqBy-49nP1pe0.js";import"./iteratee-CjmEdIh3.js";import"./Cross-Do-dEvhe.js";import"./Sector-DTKYmg9Y.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
