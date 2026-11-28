import{R as t}from"./iframe-CEOcKmGw.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CKsx6WO7.js";import{R as l}from"./zIndexSlice-CiEef8XQ.js";import{C as x}from"./ComposedChart-J85IyTIf.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Clul6_h4.js";import{L as a}from"./Line-CoBlTWiJ.js";import{X as c}from"./XAxis-B26ovWKq.js";import{T as g}from"./Tooltip-CvDN_ahZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYr_xqfR.js";import"./get-CjriyByo.js";import"./Label-117eeUsO.js";import"./Text-DjdyS2vT.js";import"./ZIndexLayer-HS0bB4v1.js";import"./index-BhfBOJlX.js";import"./index-B4GxfADJ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DzXEN5ID.js";import"./redux-toolkit.esm-DC-2ZmEE.js";import"./axisSelectors-CJM_8ex7.js";import"./diverging-C6Ieh2d1.js";import"./CartesianAxis-C2htIN8U.js";import"./Layer-CilNGxkP.js";import"./types-zV1beHdF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cm6rCEUi.js";import"./index-hUnwMjRM.js";import"./index-B3ZQyVBm.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BhJ1CvlL.js";import"./index-BUv9-mmF.js";import"./fillDefinitions-Dv-gC2h3.js";import"./CartesianChart-Cviz3rby.js";import"./chartDataContext-s_ipfXiv.js";import"./CategoricalChart-B3nyurDN.js";import"./dataEntryStyles-ByiL-qaM.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C_WTZRsn.js";import"./useAnimationId-CQ4Nd2U5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DIYH2Axb.js";import"./tooltipContext-n3fOIfW9.js";import"./ErrorBarContext-B1CZAmJd.js";import"./activeStyles-B6KbGipm.js";import"./SetGraphicalItem-C7zOwGOP.js";import"./getZIndexFromUnknown-BkF7VW23.js";import"./useEffectiveDataKey-C51dosGN.js";import"./omit-DGd57OFl.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-vYQw6F4M.js";import"./Curve-B0hLVS70.js";import"./step-BYzj8C4b.js";import"./path-BBMZd4YL.js";import"./ActivePoints-bOiEw6ra.js";import"./Dot-DbijbEhZ.js";import"./Symbols-DY5sZ9R9.js";import"./symbol-DSNnbMmd.js";import"./getUniqPayload-BEwHOinF.js";import"./uniqBy-vBZdTYNH.js";import"./iteratee-CEWZ8Fz3.js";import"./Cross-Ctigj_an.js";import"./Sector-D1JSkc_i.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
