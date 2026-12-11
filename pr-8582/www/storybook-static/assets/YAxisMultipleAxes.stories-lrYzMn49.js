import{R as t}from"./iframe-D8-NoLfA.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-6JxQn51X.js";import{R as l}from"./zIndexSlice-D4UYHgTK.js";import{C as x}from"./ComposedChart-CFBD4ikw.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-WiB0xJ8M.js";import{L as a}from"./Line-gt5mKtTD.js";import{X as c}from"./XAxis-B5nJnFsU.js";import{T as g}from"./Tooltip-BRy82oag.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BPQNM_lT.js";import"./get-DkFe6FfX.js";import"./Label-GSNzgST3.js";import"./Text-Bot-ypy3.js";import"./ZIndexLayer-C2cgjmhu.js";import"./index-CKP0M0WH.js";import"./index-BMEe_Jbl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bz-ZjeEH.js";import"./redux-toolkit.esm-Bh6FWz6K.js";import"./axisSelectors-v64iLs1f.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CxAQQbqB.js";import"./tags-1ets24TJ.js";import"./Layer-DlLwf0vl.js";import"./types-DdtgXTNE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DykF-zBD.js";import"./index-CSH26sAu.js";import"./index-Dd1ew0UR.js";import"./RechartsWrapper-t6vWDGyW.js";import"./index-JGaH97ss.js";import"./fillDefinitions-EJ1t1JN2.js";import"./CartesianChart-BmbO6eiD.js";import"./chartDataContext-TZ7X9j7T.js";import"./CategoricalChart-D_EBsSjI.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D7gcyEx8.js";import"./Rectangle-4MysyZ6j.js";import"./useAnimationId-Cs7BJOBV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bgzg-bZl.js";import"./tooltipContext-BGH27pKx.js";import"./ErrorBarContext-DtThOKDI.js";import"./activeStyles-BymAE98Y.js";import"./SetGraphicalItem-BaBdCUUX.js";import"./getZIndexFromUnknown-CFXZUjO5.js";import"./useEffectiveDataKey-pBdSpckq.js";import"./getRadiusAndStrokeWidthFromDot-C3x3a5Zw.js";import"./Curve-I3DfLCQs.js";import"./step-CCgac1TN.js";import"./path-BBMZd4YL.js";import"./ActivePoints-LivapC9j.js";import"./Dot-DWR36qY_.js";import"./Symbols-T84HC9R2.js";import"./symbol-CIj8Ws36.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DqBiXZ7k.js";import"./Sector-C4WXBL2q.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
