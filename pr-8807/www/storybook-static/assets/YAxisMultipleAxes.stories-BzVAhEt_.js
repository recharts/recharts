import{R as t}from"./iframe-DPQ5UBaw.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C-tDQwHV.js";import{R as l}from"./zIndexSlice-DXCU_Fn3.js";import{C as x}from"./ComposedChart-BNyADgYJ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-ckd5t8Jo.js";import{L as a}from"./Line-BcYSlDtU.js";import{X as c}from"./XAxis-7j6Laq7S.js";import{T as g}from"./Tooltip-DLT5jovG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVX6tSIP.js";import"./get-DkFe6FfX.js";import"./Label-B4wA1PLO.js";import"./Text-D3_qv3pN.js";import"./ZIndexLayer-8dw-uoz-.js";import"./index-CO5jiiMp.js";import"./index-CqO1eV2R.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D5Puj_mL.js";import"./redux-toolkit.esm-DWEqvRBW.js";import"./axisSelectors-CX0fNggw.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BS7OnLnr.js";import"./tags-1ets24TJ.js";import"./Layer-BlfzndS4.js";import"./types-ULSKGxF_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DQnYPt9i.js";import"./index-vBNHdrgG.js";import"./index-Ca7flNpj.js";import"./RechartsWrapper-CzCS7Yar.js";import"./index-3WrUrVsC.js";import"./fillDefinitions-DVQjpH28.js";import"./CartesianChart-BjQoDz29.js";import"./chartDataContext-B7Y5R9Km.js";import"./CategoricalChart-C9_7eLkd.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CtMjbwbT.js";import"./Rectangle-CDjVBko2.js";import"./useAnimationId-MG0dWfhn.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-qmj-rC6u.js";import"./tooltipContext-BrmSMcHr.js";import"./ErrorBarContext-D6Sy0V8G.js";import"./activeRowSelectors-B5iOfRRu.js";import"./activeStyles-BF5tCKzr.js";import"./SetGraphicalItem-jL-IIJjM.js";import"./getZIndexFromUnknown-DVsrKrpy.js";import"./useEffectiveDataKey-DXEV7-R-.js";import"./zoomAnimationRegistry-BCiP9tmH.js";import"./Curve-B8LPUIyf.js";import"./step-2SblPhZ-.js";import"./path-BBMZd4YL.js";import"./ActivePoints-ClkDGegY.js";import"./Dot-CHLkp0Qf.js";import"./Symbols-DRob8xUD.js";import"./symbol-D7ICz3LP.js";import"./useIsDotOffScreen-Bd5jZSph.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dsed9OFR.js";import"./Sector-4hEELdSx.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
