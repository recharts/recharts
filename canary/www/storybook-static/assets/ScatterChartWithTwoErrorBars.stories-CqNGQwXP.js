import{R as r}from"./iframe-Dw8bzkSQ.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-BGrrL_rD.js";import{C as d}from"./CartesianGrid-CcUHZoYe.js";import{X as c}from"./XAxis-DAILV4nG.js";import{Y as y}from"./YAxis-cFeiFEv1.js";import{S as h}from"./Scatter-CfDwoSes.js";import{E as e}from"./ErrorBar-DdORbzSY.js";import{T as u}from"./Tooltip-CjGj5gi7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-diq01je9.js";import"./zIndexSlice-DrjTJiM9.js";import"./resolveDefaultProps-DMXPRck4.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dd-zKfUs.js";import"./index-BXVUeLCq.js";import"./index-uuIs1xZ4.js";import"./axisSelectors-KCwYuGJx.js";import"./viewport-rLv-xDZ0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-YHS7---P.js";import"./index-DXokI6Tq.js";import"./renderedTicksSlice-DQKdu_17.js";import"./index-CgkXX_8I.js";import"./fillDefinitions-DR4C8lcF.js";import"./CartesianChart-DDJiaTaH.js";import"./chartDataContext-CW-sKWzs.js";import"./CategoricalChart-Dy915mOt.js";import"./getTicks-fDcik3lS.js";import"./Text-BD7rD0LV.js";import"./ZIndexLayer-Bc5IEwAB.js";import"./CartesianAxis-Bd_bIwps.js";import"./tags-1ets24TJ.js";import"./Layer-wpvEyzub.js";import"./Label-Bv59mBZH.js";import"./types-BWaKHFg9.js";import"./zoomAnimationRegistry-CG3cc9yK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BXFQXUYy.js";import"./tooltipContext-DMsldXkb.js";import"./Curve-8MNNaZ6B.js";import"./step-DtX0Eu8y.js";import"./path-BBMZd4YL.js";import"./Symbols-Db6bYi68.js";import"./symbol-0gFicM1g.js";import"./ActiveShapeUtils-D02Sh-hE.js";import"./ErrorBarContext-Dn90pPJp.js";import"./activeRowSelectors-B9JQZ2tZ.js";import"./activeStyles-CMN4GWaI.js";import"./useAnimationId-BmgJ-n0X.js";import"./SetGraphicalItem-KhHlDeRn.js";import"./useEffectiveDataKey-e1WTRTge.js";import"./CSSTransitionAnimate-BqCjUkF1.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DJJPhZaE.js";import"./Rectangle-TLEHolbl.js";import"./Sector-BMw8hCrJ.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Dr as __namedExportsOrder,Sr as default};
