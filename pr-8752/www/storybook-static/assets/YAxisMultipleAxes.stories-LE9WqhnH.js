import{R as t}from"./iframe-B8K5TGVf.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bxzcfkfu.js";import{R as l}from"./zIndexSlice-Dm1PeB5d.js";import{C as x}from"./ComposedChart-R5Ah94tc.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Dsjwpg3L.js";import{L as a}from"./Line-BJK5624z.js";import{X as c}from"./XAxis-CyeagMgm.js";import{T as g}from"./Tooltip-c8rC_MdZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BqpmiFMQ.js";import"./get-DkFe6FfX.js";import"./Label-B0iI_K9M.js";import"./Text-BY3GIKpc.js";import"./ZIndexLayer-Dlp8wsDm.js";import"./index-DztpEJVw.js";import"./index--5X5Mk3I.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-RdKZ2bgV.js";import"./redux-toolkit.esm-DTLU8d0l.js";import"./axisSelectors-yGGsPPjv.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bu8WXyIv.js";import"./tags-1ets24TJ.js";import"./Layer-Dtyy9AVe.js";import"./types-RFBL23gm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Co3MEcFE.js";import"./index-Bs_lzA0t.js";import"./index-C7B7t0Od.js";import"./RechartsWrapper-dyBN5JRx.js";import"./index-CZyOGYEs.js";import"./fillDefinitions-CqjkL4pE.js";import"./CartesianChart-DSi_uy9A.js";import"./chartDataContext-CHkvAPdG.js";import"./CategoricalChart-CDio158j.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DyEfE3cN.js";import"./Rectangle-B-QpKlRD.js";import"./useAnimationId-CZHFF4Hh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bn67IvqX.js";import"./tooltipContext-DOm5rFTm.js";import"./ErrorBarContext-D3_l09ZS.js";import"./activeStyles-DWNI9Wv_.js";import"./SetGraphicalItem-DtPRIfzU.js";import"./getZIndexFromUnknown-BWFBeAG1.js";import"./useEffectiveDataKey-k9gzKMYx.js";import"./Curve-CToKVh8o.js";import"./step-Bd-yfElB.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DUK2x3RV.js";import"./Dot-CoIVM5hI.js";import"./Symbols-Mud6qKah.js";import"./symbol-BqeRe12x.js";import"./useIsDotOffScreen-CCbktMb1.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C8Tpysu-.js";import"./Sector-6kFcyq3-.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Mt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Mt as __namedExportsOrder,Kt as default};
