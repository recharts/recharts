import{R as t}from"./iframe-5CoN8A34.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-aead4dyC.js";import{R as l}from"./zIndexSlice-rAdcHiXy.js";import{C as x}from"./ComposedChart-DfUHb-zz.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B-Ztj9DH.js";import{L as a}from"./Line-CugrqRlK.js";import{X as c}from"./XAxis-BudfKtPl.js";import{T as g}from"./Tooltip-BL_RUGRT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C0y73tnd.js";import"./get-cmkoey9f.js";import"./Label-C-ePgcmA.js";import"./Text-BkC2FEgC.js";import"./ZIndexLayer-CVBH85w6.js";import"./index-DukwBf-s.js";import"./index-DzN_XNZe.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cb5PEeel.js";import"./redux-toolkit.esm-BtUOW4NH.js";import"./axisSelectors-BxI3sw4y.js";import"./diverging-B1hs_Le1.js";import"./CartesianAxis-P5gm4UvD.js";import"./Layer--Lr1n-hx.js";import"./types-ZCxtx5ku.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CJ2qgymk.js";import"./index-D-7DRTLf.js";import"./index-CgRZEucr.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BAQvzEdd.js";import"./index-BkoLQ9_P.js";import"./fillDefinitions-B2xdz4bg.js";import"./CartesianChart-DSmaJO_l.js";import"./chartDataContext-BcnBDOtI.js";import"./CategoricalChart-DLUXYpbz.js";import"./dataEntryStyles-BTNpqF_l.js";import"./Rectangle-DHGamDx7.js";import"./useAnimationId-yxg56R3S.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DxUii0Qr.js";import"./tooltipContext-CzVy7jyh.js";import"./ErrorBarContext-CViPpTu7.js";import"./activeStyles-DSZjOCM9.js";import"./SetGraphicalItem-BNrYI6Vu.js";import"./getZIndexFromUnknown-CamA_HsD.js";import"./useEffectiveDataKey-Dj_Fpi46.js";import"./useZoomAwareAnimation-D7Jg0NsN.js";import"./omit-CmUZZaGs.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dvb05fL4.js";import"./Curve-CVZykCVC.js";import"./step-fZ5h_7Ya.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dpfz-Yuk.js";import"./Dot-DctCJqCV.js";import"./Symbols-CMCRqiKn.js";import"./symbol-DGJQwelU.js";import"./getUniqPayload-qzAC2jbB.js";import"./uniqBy-CImn2pm_.js";import"./iteratee-DGkUoK1t.js";import"./Cross-um9z-6w1.js";import"./Sector-CCaR3f9n.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
