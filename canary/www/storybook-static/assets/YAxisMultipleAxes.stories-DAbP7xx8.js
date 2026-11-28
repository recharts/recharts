import{R as t}from"./iframe-BdpCzGqu.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-B2Tkb1sD.js";import{R as l}from"./zIndexSlice-DayV1G5v.js";import{C as x}from"./ComposedChart-CtuBguUR.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-kia-1hbj.js";import{L as a}from"./Line-C4U3CHmi.js";import{X as c}from"./XAxis-NN7PdKOY.js";import{T as g}from"./Tooltip-funRBCgb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1p0wi-3.js";import"./get-CjriyByo.js";import"./Label-bYXYNfoE.js";import"./Text-D7WLjuUi.js";import"./ZIndexLayer-BkQKyrx2.js";import"./index-DQ4v35bN.js";import"./index-CqNZ9ldg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CtV-vhMj.js";import"./redux-toolkit.esm-C1ya2Wlg.js";import"./axisSelectors-D_X1DQPD.js";import"./diverging-BX1aDndF.js";import"./CartesianAxis-DhVkLf9p.js";import"./Layer-D0xDKWeu.js";import"./types-CE7IHah8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLCcjwa_.js";import"./index-CE9lIKsR.js";import"./index-nNnnvDWz.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DkGCsAhd.js";import"./index-C5JhnkJx.js";import"./fillDefinitions-BJyScwPN.js";import"./CartesianChart-DxXz6ODV.js";import"./chartDataContext-BTQoufxn.js";import"./CategoricalChart-CCmyjZdZ.js";import"./dataEntryStyles-Dqlrlsux.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C_f2HfPE.js";import"./useAnimationId-DpnKdLqL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BKNAmvDg.js";import"./tooltipContext-OclCIKwx.js";import"./ErrorBarContext-XaPST0ve.js";import"./activeStyles-DZO2l5xV.js";import"./SetGraphicalItem-FxQgH1LC.js";import"./getZIndexFromUnknown-Cd9FEJXC.js";import"./useEffectiveDataKey-F0ltcMZE.js";import"./omit-BHMsNfUC.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-C87bW0pc.js";import"./Curve-B-N7yjAP.js";import"./step-DiChhlLk.js";import"./path-BBMZd4YL.js";import"./ActivePoints-9ZUR0vZL.js";import"./Dot-Dy1JwoVv.js";import"./Symbols-CIwhmlGO.js";import"./symbol-BiuKElIR.js";import"./getUniqPayload-DkGpDXEs.js";import"./uniqBy-CmP_KEXj.js";import"./iteratee-B7ur_06z.js";import"./Cross-CGWs1OeM.js";import"./Sector-ERnc7xO1.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
