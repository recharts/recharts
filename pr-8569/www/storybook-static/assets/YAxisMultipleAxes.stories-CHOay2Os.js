import{R as t}from"./iframe-BPOODgmz.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CrP2vB6S.js";import{R as l}from"./zIndexSlice-BlYt9eHn.js";import{C as x}from"./ComposedChart-BIga8XDK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B0KJP7-g.js";import{L as a}from"./Line-DrRdG4oM.js";import{X as c}from"./XAxis-DEjPRR1-.js";import{T as g}from"./Tooltip-B1GUXuDL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgtMOLgs.js";import"./get-DkFe6FfX.js";import"./Label-RKE626_T.js";import"./Text-BDg7HTaG.js";import"./ZIndexLayer-3ASnIYHI.js";import"./index-CvfDOQqi.js";import"./index-BG7qf0rN.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BHoyvu3A.js";import"./redux-toolkit.esm-PtC5G1W2.js";import"./axisSelectors-HZ_H9aZJ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CT_tH4qL.js";import"./tags-1ets24TJ.js";import"./Layer-B_DbbFgu.js";import"./types-D97O8a1d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-9NmmlWYl.js";import"./index-JXsaBE65.js";import"./index-Bohx0_Gj.js";import"./RechartsWrapper-CRNjvPSG.js";import"./index-CCpYP29O.js";import"./fillDefinitions-BkkzVkIJ.js";import"./CartesianChart-NijyUw9T.js";import"./chartDataContext-DCEmbElA.js";import"./CategoricalChart-Bp-QrdOv.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Se6dqWQx.js";import"./Rectangle-CCtlPLyq.js";import"./useAnimationId-BsQT93zi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DcGWRvK0.js";import"./tooltipContext-B7KU8JIH.js";import"./ErrorBarContext-183pUUqT.js";import"./activeStyles-BInjQJAw.js";import"./SetGraphicalItem-SAXtzAhm.js";import"./getZIndexFromUnknown-C0L76jB1.js";import"./useEffectiveDataKey-C2U8LwSW.js";import"./getRadiusAndStrokeWidthFromDot-CBQZjdc0.js";import"./Curve-CVP3CIMx.js";import"./step-DEOROrT5.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CFPaw9Lv.js";import"./Dot-DhFxkLtL.js";import"./Symbols-B0KwUFPV.js";import"./symbol-CicmnZtq.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CcUBj9UC.js";import"./Sector-BiWPz2g6.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
