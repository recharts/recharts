import{R as r}from"./iframe-CO3UCSAc.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-BD72_hii.js";import{C as d}from"./CartesianGrid-C18Ocku-.js";import{X as c}from"./XAxis-DXZMGDyx.js";import{Y as y}from"./YAxis-Oxe6mgJu.js";import{S as h}from"./Scatter-Dva_qaUk.js";import{E as e}from"./ErrorBar-CzUlO0xc.js";import{T as u}from"./Tooltip-CHPbwDLV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CE8GNbIV.js";import"./zIndexSlice-d6pTsHzp.js";import"./resolveDefaultProps-CM3ZDzuK.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C-Puf2OE.js";import"./index-BEKGBnKF.js";import"./index-DuNkki4X.js";import"./axisSelectors-CuuzA6sc.js";import"./polarAxisSelectors-BZzT8Pvg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-wtMlVfUj.js";import"./index-BfD2oU_C.js";import"./index-D4QkNt6n.js";import"./renderedTicksSlice-Br1wHPHE.js";import"./index-Da_L_DUA.js";import"./fillDefinitions-X7wLCVrW.js";import"./CartesianChart-BpLXo0Nw.js";import"./chartDataContext-Be6nBYjg.js";import"./CategoricalChart-y-juOPtK.js";import"./CartesianAxis-RDrxPGgg.js";import"./Layer-BBXpV0x3.js";import"./Text-C-CTzMyY.js";import"./ZIndexLayer-B-kJykiW.js";import"./Label-BAdXAjJe.js";import"./types-hONSiQOL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-BjzduAmI.js";import"./activeStyles-BJlQaeO2.js";import"./useAnimationId-B-UBeroE.js";import"./Curve-Cpzo8JtF.js";import"./step-BJ9sisGC.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DKDiiD2J.js";import"./Symbols-BBdcxskV.js";import"./symbol-BGF8vDse.js";import"./ActiveShapeUtils-CEPZ9GUj.js";import"./ErrorBarContext-Dggu6d8P.js";import"./SetGraphicalItem-DUS8Q7p8.js";import"./useEffectiveDataKey-ClEGG6tV.js";import"./CSSTransitionAnimate-LzeVkrDT.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-BUtWuqlG.js";import"./uniqBy-D56pMTX8.js";import"./iteratee-DEinXVXM.js";import"./isArguments-yB-y1yaH.js";import"./Cross-bwfq32Mi.js";import"./Rectangle-D0oMNXo4.js";import"./Sector-DZJ03wV6.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Ar as __namedExportsOrder,Yr as default};
