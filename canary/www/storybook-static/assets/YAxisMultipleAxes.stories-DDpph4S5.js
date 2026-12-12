import{R as t}from"./iframe-DDjgvGDu.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CqdDP-Wx.js";import{R as l}from"./zIndexSlice-l9tQQkZC.js";import{C as x}from"./ComposedChart-BxoVadgH.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DT-a6NCk.js";import{L as a}from"./Line-C9C5csEB.js";import{X as c}from"./XAxis-mR7v7pq5.js";import{T as g}from"./Tooltip-Cmr8tK1B.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DnIx90jR.js";import"./get-DkFe6FfX.js";import"./Label-BtSI0x-2.js";import"./Text-BgcXQfyD.js";import"./ZIndexLayer-D6-mgljF.js";import"./index-DXWmuA6-.js";import"./index-nqrilFkd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-V1eX2Oo1.js";import"./redux-toolkit.esm-gB1Nwn4A.js";import"./axisSelectors-XcfsjEwO.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-2mOyMJXt.js";import"./tags-1ets24TJ.js";import"./Layer-COk-ZNrY.js";import"./types-F3FTJl7o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-41aesmtz.js";import"./index-D0-t3_2G.js";import"./index-Ba9qZBGt.js";import"./RechartsWrapper-ludMHC1A.js";import"./index-zZiEoUxx.js";import"./fillDefinitions-oHiZM5Vd.js";import"./CartesianChart-V9InkQiq.js";import"./chartDataContext-DXLGOjjP.js";import"./CategoricalChart-C1A8ecHy.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CGcADouC.js";import"./Rectangle-CB941A8t.js";import"./useAnimationId-BbuQQNM0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cls8V_Gi.js";import"./tooltipContext-BzZMGEGn.js";import"./ErrorBarContext-DN1XMOKJ.js";import"./activeStyles-4H7xa1xa.js";import"./SetGraphicalItem-CANbqAgc.js";import"./getZIndexFromUnknown-D1gFPhyz.js";import"./useEffectiveDataKey-Deu4X_-x.js";import"./getRadiusAndStrokeWidthFromDot-DGgXiOXz.js";import"./Curve-CGuW7V0x.js";import"./step-34f8S-bv.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Cl9mrvBp.js";import"./Dot-D4JEhsWs.js";import"./Symbols-ByOjFBpq.js";import"./symbol-BIoNoTzn.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DM_kv0js.js";import"./Sector-tGsOVfcz.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
