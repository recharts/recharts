import{R as t}from"./iframe-BDaJQbzg.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D0KkJFmB.js";import{R as l}from"./zIndexSlice-BESaN0Wl.js";import{C as x}from"./ComposedChart-BUxr7Ttz.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BWiuKZ1x.js";import{L as a}from"./Line-DIAxnDra.js";import{X as c}from"./XAxis-Vm4hOBPJ.js";import{T as g}from"./Tooltip-DYH9GNhD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DsMt8h5L.js";import"./get-DkFe6FfX.js";import"./Label-Dtc9rYB1.js";import"./Text-B4y-bwRz.js";import"./ZIndexLayer-DN7Sc_Pm.js";import"./index-C86PXW_2.js";import"./index-N6-2Qq3v.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DOgS2uw_.js";import"./redux-toolkit.esm-yj5FGjyZ.js";import"./axisSelectors-CrwAckcy.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CPjMqEC4.js";import"./tags-1ets24TJ.js";import"./Layer-oqrtvsn_.js";import"./types-BX7ln3AB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BAROkk03.js";import"./index-ChYsRLuH.js";import"./index-CIyZXlh-.js";import"./RechartsWrapper-CM76ZKaP.js";import"./index-C-bj8sAu.js";import"./fillDefinitions-l4DqFYCz.js";import"./CartesianChart-D_scADem.js";import"./chartDataContext-uyUQ4toT.js";import"./CategoricalChart-DYrpxO3e.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CkaJlbHQ.js";import"./Rectangle-Wm8wFCRf.js";import"./useAnimationId-BeiQbVI8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CBP-piFr.js";import"./tooltipContext-BY0qyuC0.js";import"./ErrorBarContext-C5Mfx0KN.js";import"./activeStyles-05vtQ2V_.js";import"./SetGraphicalItem-B1CdWaVo.js";import"./getZIndexFromUnknown-BJ8IvpEq.js";import"./useEffectiveDataKey-EK6TGVgM.js";import"./useIsDotOffScreen-Co6lnRez.js";import"./Curve-tz04dRlQ.js";import"./step-CO4fJMXH.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CNUN-jab.js";import"./Dot-DLaIx6Yd.js";import"./Symbols-B-YSkEr8.js";import"./symbol-r5WrVDZr.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DdMueznt.js";import"./Sector-Y3fdhDrB.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
