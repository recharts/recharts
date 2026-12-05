import{R as t}from"./iframe-DIl9x_0W.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Db8itNIA.js";import{R as l}from"./zIndexSlice-B1EHXo1A.js";import{C as x}from"./ComposedChart-CINizHxm.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DFoONxCA.js";import{L as a}from"./Line-BVbx0ka7.js";import{X as c}from"./XAxis-BXKdTZan.js";import{T as g}from"./Tooltip-CW3eIe9A.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B_faX1_J.js";import"./get-cmkoey9f.js";import"./Label-CWWEpB2N.js";import"./Text-BcijOah4.js";import"./ZIndexLayer-D-xA7LfO.js";import"./index-B9j--xHa.js";import"./index-fGk-36LF.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-8CjQevm7.js";import"./redux-toolkit.esm-v3OQ3olF.js";import"./axisSelectors-BmrgqjG8.js";import"./diverging-BB83BF_-.js";import"./CartesianAxis-RBkc6eFN.js";import"./Layer-BZ33bfBi.js";import"./types-DJFgen4X.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CEJNwJ2Y.js";import"./index-DlJi0wPg.js";import"./index-CbRen3FC.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Bs0D6z40.js";import"./index-BQkt_m0M.js";import"./fillDefinitions-v7uJFC5n.js";import"./CartesianChart-SKrFByJl.js";import"./chartDataContext-CL9LYuTC.js";import"./CategoricalChart-BLDVN-we.js";import"./dataEntryStyles-CJIJVy3Y.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Boqi_o3T.js";import"./useAnimationId-BOcYJ0x2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BKWDJTXZ.js";import"./tooltipContext-DYtIp6L_.js";import"./ErrorBarContext-CBoXJ_nN.js";import"./activeStyles-CSbfSjaZ.js";import"./SetGraphicalItem-BTG-GoK8.js";import"./getZIndexFromUnknown-D6Ns2teM.js";import"./useEffectiveDataKey-slRFackc.js";import"./useZoomAwareAnimation-MCLlCvvZ.js";import"./omit-DmTp-U9o.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BUTuM1w1.js";import"./Curve-DJX8unIR.js";import"./step-B-rH1FOt.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DrREonG2.js";import"./Dot-Bw4_-0Hn.js";import"./Symbols-BacbO6wc.js";import"./symbol-lOJsz7yE.js";import"./getUniqPayload-Den_Dxrm.js";import"./uniqBy-EouXUz0m.js";import"./iteratee-ODtnKqqq.js";import"./Cross-DSjwRQoJ.js";import"./Sector-63bDg7_h.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
