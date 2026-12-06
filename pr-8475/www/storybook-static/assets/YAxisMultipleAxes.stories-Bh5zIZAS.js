import{R as t}from"./iframe-C-rkHSNG.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DJmsssk1.js";import{R as l}from"./zIndexSlice-C0uhX5X3.js";import{C as x}from"./ComposedChart-BgVG8jh4.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BIOrIr-g.js";import{L as a}from"./Line-CHAzuVil.js";import{X as c}from"./XAxis-D5g9-wFc.js";import{T as g}from"./Tooltip-B7DOgB1p.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pRXkyr8-.js";import"./get-cmkoey9f.js";import"./Label-D_1pfrMh.js";import"./Text-BvbeztGN.js";import"./ZIndexLayer-BmB6a_lv.js";import"./index-B_ciz8ca.js";import"./index-DDvfF1eZ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-wQ4sXOrN.js";import"./redux-toolkit.esm-DdlZuRlH.js";import"./axisSelectors-D_M7O9nA.js";import"./diverging-DJGtw0c3.js";import"./CartesianAxis-DW0t_9NS.js";import"./Layer-DTGZxjrM.js";import"./types-BVLh6r84.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C7vb8IB5.js";import"./index-Dz8kH4L6.js";import"./index-4HzP58Yk.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-IfbJs7ei.js";import"./index-D-7-FjpG.js";import"./fillDefinitions-CmzII_yn.js";import"./CartesianChart-CoBRLJ9N.js";import"./chartDataContext-BxWoZgLL.js";import"./CategoricalChart-CsQSlAS_.js";import"./dataEntryStyles-CnhXm-Tk.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-szQ4ucSF.js";import"./useAnimationId-DJmYVfYg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DQSFEHz7.js";import"./tooltipContext-AYhRU6YM.js";import"./ErrorBarContext-D7R4dZof.js";import"./activeStyles-BHE4nD3d.js";import"./SetGraphicalItem-Dmt0vMo-.js";import"./getZIndexFromUnknown-G0xReqfD.js";import"./useEffectiveDataKey-CKBwE42x.js";import"./useZoomAwareAnimation-CQM63W_5.js";import"./omit-B0b4rfaM.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CvmI36zY.js";import"./Curve-CiECqlKB.js";import"./step-BXknQvVS.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BFlL5srP.js";import"./Dot-CiJmC0NG.js";import"./Symbols-DfVHXw67.js";import"./symbol-paEqajQH.js";import"./getUniqPayload-C3mX-qmi.js";import"./uniqBy-BVtNi6Sl.js";import"./iteratee-BEhF_r-q.js";import"./Cross-D5aJthdq.js";import"./Sector-XT7pFuOw.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
