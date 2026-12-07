import{R as t}from"./iframe-9dimDRbs.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DlR-IBRz.js";import{R as l}from"./zIndexSlice-CA52WGCM.js";import{C as x}from"./ComposedChart-CdArQhYe.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CIJAAX8a.js";import{L as a}from"./Line-BjLqTFS3.js";import{X as c}from"./XAxis-DChM2wxA.js";import{T as g}from"./Tooltip-CXtWbe9j.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZQcNEp_.js";import"./get-cmkoey9f.js";import"./Label-S0vx2FEe.js";import"./Text-BApyLlaL.js";import"./ZIndexLayer-3W01pfce.js";import"./index-DqxT69DU.js";import"./index-BWZU5y1p.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CUOHaukS.js";import"./redux-toolkit.esm-WucTIvFS.js";import"./axisSelectors-Dv_RMi7D.js";import"./diverging-DDnCjfm7.js";import"./CartesianAxis-Dex3VUHs.js";import"./Layer-CGb1Oe4R.js";import"./types-Bs-PbNKN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DynDjm_6.js";import"./index-JH9eFS48.js";import"./index-B8BKS_R7.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-PIHj1eKH.js";import"./index-VIR2RY1v.js";import"./fillDefinitions-22Eepq5d.js";import"./CartesianChart-BaVZPph9.js";import"./chartDataContext-D37zcvdO.js";import"./CategoricalChart-9WF0woqc.js";import"./dataEntryStyles-B-kQefHO.js";import"./Rectangle-CJtghB38.js";import"./useAnimationId-CzFlcZg8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D1I1WOfB.js";import"./tooltipContext-Cyagw3PL.js";import"./ErrorBarContext-mNLdTt0r.js";import"./activeStyles-C35eZFll.js";import"./SetGraphicalItem-DWzlLDtC.js";import"./getZIndexFromUnknown-Abw0t9DT.js";import"./useEffectiveDataKey-DgH2wrFm.js";import"./useZoomAwareAnimation-q8aUBeoU.js";import"./omit-DrHckUqJ.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DtkCC_Rq.js";import"./Curve-DXztL6Hy.js";import"./step-BNKJ9g7I.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B2mRqbFZ.js";import"./Dot-DjctHpkj.js";import"./Symbols-DyHYLF0v.js";import"./symbol-Ct_kXecO.js";import"./getUniqPayload-zvfKWOzB.js";import"./uniqBy-B91X2Ph7.js";import"./iteratee-D-Wb5O3T.js";import"./Cross-hUa0IALf.js";import"./Sector-B5pAqfc2.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
