import{R as t}from"./iframe-CZw24FHI.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bdm2MZFd.js";import{R as l}from"./zIndexSlice-XrH-dXno.js";import{C as x}from"./ComposedChart-CH9gJTCa.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-D0tln2ks.js";import{L as a}from"./Line-DIsVEjoP.js";import{X as c}from"./XAxis-6qoDNZOt.js";import{T as g}from"./Tooltip-CtWK-2TZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DBaByzMn.js";import"./get-DkFe6FfX.js";import"./Label-DkgoR_VZ.js";import"./Text-C7yl8wxw.js";import"./ZIndexLayer-DdXFDX3M.js";import"./index-Ue7oBKAk.js";import"./index-B-NX6mDl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cj_VvEw-.js";import"./redux-toolkit.esm-BfB1iGZR.js";import"./axisSelectors-CvXWEn0M.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-itjzTfDX.js";import"./tags-1ets24TJ.js";import"./Layer-YJyryjEz.js";import"./types-QLboTdYP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BH6NXx1k.js";import"./index-BmjiEoSP.js";import"./index-C7YNfX2A.js";import"./RechartsWrapper-BrsU9Twb.js";import"./index-BsfRgsS_.js";import"./fillDefinitions-BOli4YNQ.js";import"./CartesianChart-DQdrpOiH.js";import"./chartDataContext-BntEDVTD.js";import"./CategoricalChart-r7zqt1rl.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cm9mnguI.js";import"./Rectangle-BHFsA3g9.js";import"./useAnimationId-Dne7x5-N.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPSFQnvL.js";import"./tooltipContext-Cy5rjBiO.js";import"./ErrorBarContext-CPUMO87I.js";import"./activeStyles-VtPW1Sgf.js";import"./SetGraphicalItem-Ca5nEhTB.js";import"./getZIndexFromUnknown-D4g52T6v.js";import"./useEffectiveDataKey-C2bRTWZY.js";import"./useIsDotOffScreen-oBzG51YN.js";import"./Curve-CJsqYt4S.js";import"./step-B11s0tAj.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D8sjUfJS.js";import"./Dot-BFcuYJTL.js";import"./Symbols-C4EGKqpQ.js";import"./symbol-kB3GLO4y.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C4RsZBNP.js";import"./Sector-lwJtmQ36.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
