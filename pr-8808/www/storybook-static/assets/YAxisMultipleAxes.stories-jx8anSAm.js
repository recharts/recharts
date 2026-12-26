import{R as t}from"./iframe-Bgj4at4F.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-spnfPfQo.js";import{R as l}from"./zIndexSlice-u8ZIlwen.js";import{C as x}from"./ComposedChart-BnWG3TGS.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-rck7Wukl.js";import{L as a}from"./Line-DHQJliAl.js";import{X as c}from"./XAxis-CJNLUuJp.js";import{T as g}from"./Tooltip-DuLdiuO0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DAyv3K1w.js";import"./get-DkFe6FfX.js";import"./Label-C67ytEcV.js";import"./Text-ff-xIzoB.js";import"./ZIndexLayer-UOpz8Qct.js";import"./index-DYk5A3D5.js";import"./index-BjyijXbq.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C6sbGXlA.js";import"./redux-toolkit.esm-BACapvj0.js";import"./axisSelectors-DN6JPRO7.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DFaOu9x3.js";import"./tags-1ets24TJ.js";import"./Layer-CMxgPNq9.js";import"./types-DJkedUzp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbQ_tojj.js";import"./index-yaoyW1mg.js";import"./index-BQeuJ9cU.js";import"./RechartsWrapper-BEZ-Wmag.js";import"./index-mpV7nhNA.js";import"./fillDefinitions-BrNxpnxz.js";import"./CartesianChart-BTUitnaf.js";import"./chartDataContext-CN1ytR4V.js";import"./CategoricalChart-BbQRJscl.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BXFG5mdI.js";import"./Rectangle-Cy6dRTpq.js";import"./useAnimationId-CtRPExwq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CjU5FxJ9.js";import"./tooltipContext-BaVSwehc.js";import"./ErrorBarContext-DgfjeAvq.js";import"./activeRowSelectors-BuzfEaa_.js";import"./activeStyles-CoDN-nuA.js";import"./SetGraphicalItem-L6OcSY8l.js";import"./getZIndexFromUnknown-DsDmtvR2.js";import"./useEffectiveDataKey-B2nzJqqd.js";import"./zoomAnimationRegistry-D07PK0xZ.js";import"./Curve-BlKpQXLB.js";import"./step-BQ_8xeTq.js";import"./path-BBMZd4YL.js";import"./ActivePoints-c_7aY7Mo.js";import"./Dot-DNArOqA0.js";import"./Symbols-BNDoJlWQ.js";import"./symbol-CGN_RRTw.js";import"./useIsDotOffScreen-BU-hM9Cy.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BkhDIexk.js";import"./Sector-d7z3Rlyj.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
