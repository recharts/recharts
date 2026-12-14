import{R as t}from"./iframe-1EwxExYG.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BkejXiMU.js";import{R as l}from"./zIndexSlice-CfzkqTYc.js";import{C as x}from"./ComposedChart-B_0Fa1W0.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C-qSKcA4.js";import{L as a}from"./Line-CmRiJi3e.js";import{X as c}from"./XAxis-Cqv4d4Rf.js";import{T as g}from"./Tooltip-CVGGcQWH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BOx579pB.js";import"./get-DkFe6FfX.js";import"./Label-BtYmWQnM.js";import"./Text-Ci-cAyO3.js";import"./ZIndexLayer-DV9YueHF.js";import"./index-DyQgmsap.js";import"./index-Dw5vzQ6z.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DKlZp7oG.js";import"./redux-toolkit.esm-BySMXMQF.js";import"./axisSelectors-DPmkpgGI.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Ds_zISH2.js";import"./tags-1ets24TJ.js";import"./Layer-9ucCtfHL.js";import"./types-BMC1dAen.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BTJxt3TW.js";import"./index-VXkJxkjw.js";import"./index-DgKx2zG7.js";import"./RechartsWrapper-BS79IF9X.js";import"./index-0Xawwcy8.js";import"./fillDefinitions-BCF3ieOA.js";import"./CartesianChart-Cqfi4l_c.js";import"./chartDataContext-Sh0f6IqM.js";import"./CategoricalChart-BRvAT8vI.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DqyURduo.js";import"./Rectangle-BmlDbfZP.js";import"./useAnimationId-XILBT6Lg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-zgPHoMVM.js";import"./tooltipContext-C47Lp-D2.js";import"./ErrorBarContext-CkqfaLF4.js";import"./activeStyles-Bph5Pxuv.js";import"./SetGraphicalItem-xYY_mKWZ.js";import"./getZIndexFromUnknown-jOtDmG7M.js";import"./useEffectiveDataKey-DjYU1aKU.js";import"./getRadiusAndStrokeWidthFromDot-CEyj8xLD.js";import"./Curve-BbF6wkwd.js";import"./step-Cdmg9hPe.js";import"./path-BBMZd4YL.js";import"./ActivePoints-LF9a9klp.js";import"./Dot-9eF74Pbe.js";import"./Symbols-C5UV3tUC.js";import"./symbol-DHgLlUwe.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cdscg2lg.js";import"./Sector-BcTx5DlB.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
