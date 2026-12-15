import{R as t}from"./iframe-COvHCc2O.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CWYAKWWV.js";import{R as l}from"./zIndexSlice-CGwjEtv_.js";import{C as x}from"./ComposedChart-Ci-e5xQ6.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BRb0Ztyz.js";import{L as a}from"./Line-CDAZUHDg.js";import{X as c}from"./XAxis-CyB2FqKv.js";import{T as g}from"./Tooltip-1BW4K0Pb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C11nWdAW.js";import"./get-DkFe6FfX.js";import"./Label-CeNdlwLb.js";import"./Text-gQ-ASo_x.js";import"./ZIndexLayer-Cm56qJDy.js";import"./index-Le_vEhfW.js";import"./index-C9ctbiCR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CDUO1IaN.js";import"./redux-toolkit.esm-Ci3mg4j7.js";import"./axisSelectors-DHSFPy4x.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Cz_2AWCN.js";import"./tags-1ets24TJ.js";import"./Layer-BhF1jnMq.js";import"./types-DTpymSEM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BrXRBt02.js";import"./index-BAl1ieAH.js";import"./index-CgHmQgLz.js";import"./RechartsWrapper-CkxRprPD.js";import"./index-C11kW9z5.js";import"./fillDefinitions-DerFioMM.js";import"./CartesianChart-DfyTwsjJ.js";import"./chartDataContext-BxtHrCAN.js";import"./CategoricalChart-BQSpzubN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cc_I-tb-.js";import"./Rectangle-AuvNObVO.js";import"./useAnimationId-B4BJ9g9K.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-RDbIeMvZ.js";import"./tooltipContext-_r31EeLj.js";import"./ErrorBarContext-BsRAGUqL.js";import"./activeStyles-Su-J3YcR.js";import"./SetGraphicalItem-B7hLF6LH.js";import"./getZIndexFromUnknown-CBpJa8FZ.js";import"./useEffectiveDataKey-Cvqt_JPz.js";import"./getRadiusAndStrokeWidthFromDot-5qd4JOEa.js";import"./Curve-BUxHy5Qu.js";import"./step-nA2mZAE0.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B54iT7zp.js";import"./Dot-DxEuLtTu.js";import"./Symbols-B6-cm_g-.js";import"./symbol-BK5Ivqau.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dex0_90h.js";import"./Sector-D9bpQzgf.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
