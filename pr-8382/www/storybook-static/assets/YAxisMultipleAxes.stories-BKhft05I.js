import{R as t}from"./iframe-Dj_jyNx9.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-5AX3__xU.js";import{R as l}from"./zIndexSlice-BweGKyOq.js";import{C as x}from"./ComposedChart-Br7mScJv.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-uglwtMb_.js";import{L as a}from"./Line-CXKzK9Ob.js";import{X as c}from"./XAxis-B7D7geMR.js";import{T as g}from"./Tooltip-BTIlIlor.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-NorcM_GI.js";import"./get-cmkoey9f.js";import"./Label-Ch_p7Wue.js";import"./Text-C6uNocyP.js";import"./ZIndexLayer-CBArRGuY.js";import"./index-BBhTvt05.js";import"./index-Bidi0iQG.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-iA3nfkjA.js";import"./redux-toolkit.esm-BXB3QDcS.js";import"./axisSelectors-CQ2jeVxW.js";import"./diverging-B3wD0meM.js";import"./CartesianAxis-Bb3Y-RiS.js";import"./Layer-0zn_caeS.js";import"./types-Bs21hPlZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-38i3FiGS.js";import"./index-XDyR4fYS.js";import"./index-BHWWOqam.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-D-0V28Kd.js";import"./index-ILBBlly6.js";import"./fillDefinitions-DjC1gCEn.js";import"./CartesianChart-Bl1ubf3R.js";import"./chartDataContext-lvssOc74.js";import"./CategoricalChart-D5xZKRjA.js";import"./dataEntryStyles-B7bAlb4j.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dt2mGkGx.js";import"./useAnimationId-Cj56bE-D.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-w3zl02UW.js";import"./tooltipContext-C_zMm1JW.js";import"./ErrorBarContext-C3q5QobQ.js";import"./activeStyles-DKAjBg0h.js";import"./SetGraphicalItem-Bc-2e3rW.js";import"./getZIndexFromUnknown-CRLWfm_E.js";import"./useEffectiveDataKey-Bpited_n.js";import"./useZoomAwareAnimation-Dz8G3Bk5.js";import"./omit-C9kWwIPn.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-B5OseHYW.js";import"./Curve-CUbJnxiZ.js";import"./step-Bzut3sQT.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BO1j-2mo.js";import"./Dot-CT-diDX8.js";import"./Symbols-DpUhSFS5.js";import"./symbol-DlGq23zT.js";import"./getUniqPayload-DYGxnNFK.js";import"./uniqBy-B_z58sRf.js";import"./iteratee-BECqPkZ3.js";import"./Cross-gxFS-eXH.js";import"./Sector-DGysZywB.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
