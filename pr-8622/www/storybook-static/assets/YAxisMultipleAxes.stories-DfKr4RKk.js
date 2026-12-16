import{R as t}from"./iframe-C8WzLcL-.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CsspcPYt.js";import{R as l}from"./zIndexSlice-Bi3YIPUw.js";import{C as x}from"./ComposedChart-D8jSx7oK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BLegBGm0.js";import{L as a}from"./Line-sOl4RooF.js";import{X as c}from"./XAxis-BfPi4vDZ.js";import{T as g}from"./Tooltip-AFBERMKl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-OfTJDugL.js";import"./get-DkFe6FfX.js";import"./Label-BW7OeOik.js";import"./Text-CcOKgK42.js";import"./ZIndexLayer-BtFBmlxY.js";import"./index-C1GVWbHL.js";import"./index-C44M9mNB.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DUzTCmfg.js";import"./redux-toolkit.esm-h9QZuGwu.js";import"./axisSelectors-CYGUEtF-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-dwzG4X9-.js";import"./tags-1ets24TJ.js";import"./Layer-CWrj9N4-.js";import"./types-Dka_elXD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DnJAWOGi.js";import"./index-BOEw3_g-.js";import"./index-Bse_8bc5.js";import"./RechartsWrapper-CyWDYFc3.js";import"./index-CV6zTzNI.js";import"./fillDefinitions-BOfLsW5H.js";import"./CartesianChart-BUZ4UiGb.js";import"./chartDataContext-B4KdTtal.js";import"./CategoricalChart-Bsbsh5q7.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CyDt4jHV.js";import"./Rectangle-BurShZ1y.js";import"./useAnimationId-BZT5DK83.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Ta8sS03S.js";import"./tooltipContext-BhJihJtY.js";import"./ErrorBarContext-CIpcSVVB.js";import"./activeStyles-BV0d9NUc.js";import"./SetGraphicalItem-0IC_yqP0.js";import"./getZIndexFromUnknown-u9DbIHvx.js";import"./useEffectiveDataKey-mjrY4sxR.js";import"./getRadiusAndStrokeWidthFromDot-BOxSj4mj.js";import"./Curve-DLvDaZW2.js";import"./step-CPJg15Rk.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dw6pfexp.js";import"./Dot-CkTegHCm.js";import"./Symbols-CW_hReEf.js";import"./symbol-BHGaigaq.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-V-4WGGaC.js";import"./Sector-BtZxHkH_.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
