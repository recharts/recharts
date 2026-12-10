import{R as t}from"./iframe-Cd3IroW9.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DtR5Nbwm.js";import{R as l}from"./zIndexSlice-OZxzAI_J.js";import{C as x}from"./ComposedChart-fylfHklR.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C_3p2V_q.js";import{L as a}from"./Line-CkEcbMTV.js";import{X as c}from"./XAxis-DHbE7yYL.js";import{T as g}from"./Tooltip-1Unbhr8E.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CcL6yZxX.js";import"./get-DkFe6FfX.js";import"./Label-Cug3oAzD.js";import"./Text-CkAAoveM.js";import"./ZIndexLayer-Cr808BZS.js";import"./index-BOCrBFrL.js";import"./index-BW7oQl1N.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-g-1zm_33.js";import"./redux-toolkit.esm-lNLGqcr8.js";import"./axisSelectors-u_sVkHV_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis--kyVUkLs.js";import"./tags-1ets24TJ.js";import"./Layer-DamsfFTk.js";import"./types-C8Y1cOWE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-6F3og6JS.js";import"./index-Dt8EMGkE.js";import"./index-DZxnSg28.js";import"./RechartsWrapper-DaX_7MM9.js";import"./index-ClVqSlcH.js";import"./fillDefinitions-BDm50gdl.js";import"./CartesianChart-_rWp_ydX.js";import"./chartDataContext-DK--kmsR.js";import"./CategoricalChart-B0rBY0ia.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CRFM24Zt.js";import"./Rectangle-CbLgTkvs.js";import"./useAnimationId-7Vq5ZJlr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C1FUChjw.js";import"./tooltipContext-S5m-wTXP.js";import"./ErrorBarContext-BLltJtYD.js";import"./activeStyles-BFEJh4cd.js";import"./SetGraphicalItem-fm-Wa8PA.js";import"./getZIndexFromUnknown-kDfGbgkg.js";import"./useEffectiveDataKey-CQFZ5wVa.js";import"./getRadiusAndStrokeWidthFromDot-DaJ6kJd8.js";import"./Curve-BQLeCiFH.js";import"./step-Bs9WPUpt.js";import"./path-BBMZd4YL.js";import"./ActivePoints-GT-v0H2V.js";import"./Dot-CzR2eqHT.js";import"./Symbols-yKhT1X01.js";import"./symbol-Ae2PjjvW.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CXZJ_2K8.js";import"./Sector-DjmZgJcj.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
