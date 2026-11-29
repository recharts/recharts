import{R as r}from"./iframe-BFYJs7_m.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-CBJ1BcqZ.js";import{C as d}from"./CartesianGrid-DYgvxAQ9.js";import{X as c}from"./XAxis-CCnRfWgP.js";import{Y as y}from"./YAxis-BrEcTmCW.js";import{S as h}from"./Scatter-D-wB5GKe.js";import{E as e}from"./ErrorBar-DYMiqDPP.js";import{T as u}from"./Tooltip-Bf52ajKP.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-R6Nsloj4.js";import"./zIndexSlice-CmpLA5XD.js";import"./resolveDefaultProps-DDQ-H3t_.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cz48utl5.js";import"./index-CDrwZtNP.js";import"./index-ClzpYuwm.js";import"./axisSelectors-CJT5Kt-p.js";import"./polarAxisSelectors-mhK5QntG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-s0n6BGcV.js";import"./index-Df-UvbfW.js";import"./index-CmkCJwKJ.js";import"./renderedTicksSlice-CGWrR1OZ.js";import"./index-ByEVpRNE.js";import"./fillDefinitions-BjEpJ2cR.js";import"./CartesianChart-DAhSPgbw.js";import"./chartDataContext-oWU6GDvP.js";import"./CategoricalChart-BYR3S7U4.js";import"./CartesianAxis-C7gYA77s.js";import"./Layer-huD2PsLK.js";import"./Text-V9kfNSxU.js";import"./ZIndexLayer-CkdCCA1g.js";import"./Label-BjXA11F8.js";import"./types-DFkTuOES.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-C_Xb_LhH.js";import"./activeStyles-Db50eKfR.js";import"./useAnimationId-ClqpbCbW.js";import"./Curve-BcvmLWNI.js";import"./step-DwbBRlZK.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DCwqRZ9c.js";import"./Symbols-ASSD5zA5.js";import"./symbol-CvPmmeSJ.js";import"./ActiveShapeUtils-BY3HalOU.js";import"./ErrorBarContext-DS5dH7Ug.js";import"./SetGraphicalItem-BAeOOAN7.js";import"./useEffectiveDataKey-rNzBPVVN.js";import"./CSSTransitionAnimate-DSlrIaQr.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-DUOrqE_I.js";import"./uniqBy-D59cO64u.js";import"./iteratee-g0z7AesN.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DMUV9oRG.js";import"./Rectangle-BRFKiO0e.js";import"./Sector-BXr7Jb9R.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
