import{R as t}from"./iframe-y00kDQhc.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Dd7PaRN1.js";import{R as l}from"./zIndexSlice-CYA5x0sN.js";import{C as x}from"./ComposedChart-DUtywZVX.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BtGm4-wr.js";import{L as a}from"./Line-4eIOU1do.js";import{X as c}from"./XAxis-BlBjDP4u.js";import{T as g}from"./Tooltip-1Tss8Kca.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjlQy1XI.js";import"./get-DkFe6FfX.js";import"./Label-DLYkiHrj.js";import"./Text-CU0s-e6O.js";import"./ZIndexLayer-45X_ac1L.js";import"./index-CLJnXVk0.js";import"./index-44KXQ37c.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C0S7ag_k.js";import"./redux-toolkit.esm-7MKrN8JG.js";import"./axisSelectors-CEiXX9nu.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BfP3UKap.js";import"./tags-1ets24TJ.js";import"./Layer-KRqANZIK.js";import"./types-CWvpweis.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B4cWE4qW.js";import"./index-BMr-C4v6.js";import"./index-ksvaMRaO.js";import"./RechartsWrapper-emBI0-Ho.js";import"./index-DUjLas4X.js";import"./fillDefinitions-DluJmX4f.js";import"./CartesianChart-BKY6vf8H.js";import"./chartDataContext-BpAWZtnS.js";import"./CategoricalChart-D5dWf_YO.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BHj8Ufr4.js";import"./Rectangle-QzMBafEc.js";import"./useAnimationId-dDnujlMZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BjV6Dc4G.js";import"./tooltipContext-qqOiJqFa.js";import"./ErrorBarContext-LmfEA4gQ.js";import"./activeStyles-B2jrwwxL.js";import"./SetGraphicalItem-BZ2_5tTY.js";import"./getZIndexFromUnknown-8krYlel8.js";import"./useEffectiveDataKey-CeNj2Cs_.js";import"./getRadiusAndStrokeWidthFromDot-DBXEPOlx.js";import"./Curve-CKFn2Kn0.js";import"./step-CPt-HbKO.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DSdBl7v4.js";import"./Dot-MaCthq5y.js";import"./Symbols-Dh6XFvSU.js";import"./symbol-i7A_snH9.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BDLdJhKR.js";import"./Sector-Djfmxngz.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
