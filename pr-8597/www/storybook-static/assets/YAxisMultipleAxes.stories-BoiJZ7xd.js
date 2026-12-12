import{R as t}from"./iframe-Coh2daSF.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Db2hBpla.js";import{R as l}from"./zIndexSlice-CTLgbOx6.js";import{C as x}from"./ComposedChart-Dsfz1IlF.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bqk2ao2_.js";import{L as a}from"./Line-lrs9zyNY.js";import{X as c}from"./XAxis-CKiMWaea.js";import{T as g}from"./Tooltip-DchLYzQh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNkz4q-Q.js";import"./get-DkFe6FfX.js";import"./Label-CYnOQcQw.js";import"./Text-C6Yz5blP.js";import"./ZIndexLayer-J7jvdPQ_.js";import"./index-CaEEjYO8.js";import"./index-BU-uV1-i.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C-PPvHM4.js";import"./redux-toolkit.esm-B4f-Bf_D.js";import"./axisSelectors-CcSSoEnm.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B1L2lcsS.js";import"./tags-1ets24TJ.js";import"./Layer-BbW8LBgd.js";import"./types-C0CyjA0L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DB3aPB9s.js";import"./index-ChPDgilY.js";import"./index-D5ZLIUCc.js";import"./RechartsWrapper--R8UUSkf.js";import"./index-BE1XMJXq.js";import"./fillDefinitions-B4BnHVAu.js";import"./CartesianChart-_9LUC2wB.js";import"./chartDataContext-X4s7SDTi.js";import"./CategoricalChart-C04tMoOL.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B_JgB1d8.js";import"./Rectangle-D1WeFwrM.js";import"./useAnimationId-B3rBQwEv.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-j5a4dvfO.js";import"./tooltipContext-K-GDe6aC.js";import"./ErrorBarContext-Obldb5fG.js";import"./activeStyles-PRuRk4Ir.js";import"./SetGraphicalItem-k9H-cwHX.js";import"./getZIndexFromUnknown-L-IzZSJ2.js";import"./useEffectiveDataKey-BgEBuEvt.js";import"./getRadiusAndStrokeWidthFromDot-BlbbG9LI.js";import"./Curve-4zTV4yUo.js";import"./step-BwB6tEEq.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DU6jHj-3.js";import"./Dot-BuAMXy92.js";import"./Symbols-BLrxLbQj.js";import"./symbol-o4Ndfbwm.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-yOZ2ZNpc.js";import"./Sector-B34UZ3Qr.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
