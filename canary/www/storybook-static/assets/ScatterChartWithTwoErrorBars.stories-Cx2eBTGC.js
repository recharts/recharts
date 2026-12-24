import{R as r}from"./iframe-BDaJQbzg.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-CebUUhgV.js";import{C as d}from"./CartesianGrid-DpRpEi-7.js";import{X as c}from"./XAxis-Vm4hOBPJ.js";import{Y as y}from"./YAxis-D0KkJFmB.js";import{S as h}from"./Scatter-CXBIJwo0.js";import{E as e}from"./ErrorBar-d0dVogXT.js";import{T as u}from"./Tooltip-DYH9GNhD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CM76ZKaP.js";import"./zIndexSlice-BESaN0Wl.js";import"./resolveDefaultProps-DsMt8h5L.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-yj5FGjyZ.js";import"./index-C86PXW_2.js";import"./index-N6-2Qq3v.js";import"./axisSelectors-CrwAckcy.js";import"./polarAxisSelectors-DOgS2uw_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-ChYsRLuH.js";import"./index-CIyZXlh-.js";import"./renderedTicksSlice-BAROkk03.js";import"./index-C-bj8sAu.js";import"./fillDefinitions-l4DqFYCz.js";import"./CartesianChart-D_scADem.js";import"./chartDataContext-uyUQ4toT.js";import"./CategoricalChart-DYrpxO3e.js";import"./CartesianAxis-CPjMqEC4.js";import"./tags-1ets24TJ.js";import"./Layer-oqrtvsn_.js";import"./Text-B4y-bwRz.js";import"./ZIndexLayer-DN7Sc_Pm.js";import"./Label-Dtc9rYB1.js";import"./types-BX7ln3AB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CkaJlbHQ.js";import"./tooltipContext-BY0qyuC0.js";import"./Curve-tz04dRlQ.js";import"./step-CO4fJMXH.js";import"./path-BBMZd4YL.js";import"./Symbols-B-YSkEr8.js";import"./symbol-r5WrVDZr.js";import"./ActiveShapeUtils-CBP-piFr.js";import"./ErrorBarContext-C5Mfx0KN.js";import"./activeStyles-05vtQ2V_.js";import"./useAnimationId-BeiQbVI8.js";import"./SetGraphicalItem-B1CdWaVo.js";import"./useEffectiveDataKey-EK6TGVgM.js";import"./CSSTransitionAnimate-B6nZFs5H.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DdMueznt.js";import"./Rectangle-Wm8wFCRf.js";import"./Sector-Y3fdhDrB.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Xr as __namedExportsOrder,Er as default};
