import{R as t}from"./iframe-CY4Z0_RA.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DCfi-uu7.js";import{R as l}from"./zIndexSlice-D2pY7E4H.js";import{C as x}from"./ComposedChart-CfKajTWX.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Cs2U6BuM.js";import{L as a}from"./Line-CmnFA8As.js";import{X as c}from"./XAxis-nE41Rm65.js";import{T as g}from"./Tooltip-Bke3FCOl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-m--B45hE.js";import"./get-DkFe6FfX.js";import"./Label-RxhzHBvv.js";import"./Text-wKowEE15.js";import"./ZIndexLayer-D8ZHFKY5.js";import"./index-Ej4RehL6.js";import"./index-DPYC6--v.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-XDk_aKiL.js";import"./redux-toolkit.esm-C44__jzD.js";import"./axisSelectors-l3Q36Ekl.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-7L2NzYN4.js";import"./tags-1ets24TJ.js";import"./Layer-BDBljO_L.js";import"./types-D0q14qsf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CfEhw_RR.js";import"./index-DYvLCm7o.js";import"./index-DMG5AlQO.js";import"./RechartsWrapper-zR0tgIma.js";import"./index-CcMIWzN2.js";import"./fillDefinitions-D0U4cR6f.js";import"./CartesianChart-DKYMSPmI.js";import"./chartDataContext-BVaPhQzM.js";import"./CategoricalChart-DVYLVC76.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bk06bQ8k.js";import"./Rectangle-ClGjJJNE.js";import"./useAnimationId-BIYmaS9C.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BiaOaI_n.js";import"./tooltipContext-DXnSZTHe.js";import"./ErrorBarContext-DbONwNqj.js";import"./activeStyles-Cf1_gtoE.js";import"./SetGraphicalItem-ToXDObS1.js";import"./getZIndexFromUnknown-BhESoNMV.js";import"./useEffectiveDataKey-xMYXK2mz.js";import"./getRadiusAndStrokeWidthFromDot-D1fEq0Js.js";import"./Curve-yv-gADZY.js";import"./step-D5lM4aVV.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DraRhgUT.js";import"./Dot-CgpZwxTJ.js";import"./Symbols-DQmahrbq.js";import"./symbol-Dkof8Q0d.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BHsjmP7n.js";import"./Sector-BZgFt-Ag.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
