import{R as r}from"./iframe--DsuA8we.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-CZJHF7HZ.js";import{C as d}from"./CartesianGrid-MSLWwJh3.js";import{X as c}from"./XAxis-DilDC2VP.js";import{Y as y}from"./YAxis-CmM42ySO.js";import{S as h}from"./Scatter-CdQTDJxE.js";import{E as e}from"./ErrorBar-C6WII9r_.js";import{T as u}from"./Tooltip-BCq1cSOL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-7T6Xpqqi.js";import"./zIndexSlice-DeolDbkW.js";import"./resolveDefaultProps-DgPBpJdW.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DgHeTGfL.js";import"./index-boW6wX-Y.js";import"./index-79AMz95e.js";import"./axisSelectors-CimkkmBG.js";import"./polarAxisSelectors-DX3x5WXm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6DmXYlu.js";import"./index-B7Vr9s4s.js";import"./index-BECvgV1W.js";import"./renderedTicksSlice-Dfv3guMu.js";import"./index-2k5LRUgi.js";import"./fillDefinitions-BchCuhew.js";import"./CartesianChart-BRBgJiGX.js";import"./chartDataContext-CKGo_OJS.js";import"./CategoricalChart-BbTzq1A3.js";import"./CartesianAxis-BjT8yFxZ.js";import"./Layer-u2pcuxJ9.js";import"./Text-BGnsH_xF.js";import"./ZIndexLayer-BjJzFe0F.js";import"./Label-ec-Tk8zz.js";import"./types-CF4tD60p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BKY6Vc7I.js";import"./activeStyles-qj3xyEPJ.js";import"./useAnimationId-DkDYWFs9.js";import"./Curve-BddwsN1z.js";import"./step-DIw5QiRL.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Dh8mRkhf.js";import"./Symbols-qlOYPnZ6.js";import"./symbol-BiEVTujK.js";import"./ActiveShapeUtils-CcAlL5K0.js";import"./ErrorBarContext-ClNoicVr.js";import"./SetGraphicalItem-BqREqaJc.js";import"./useEffectiveDataKey-Bgutl-q6.js";import"./useZoomAwareAnimation-XiW9nHiI.js";import"./CSSTransitionAnimate-CPpLUdwP.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-mQVKxjql.js";import"./uniqBy-l7ASEH2k.js";import"./iteratee-JEjRPrrF.js";import"./isArguments-B17H6Pa6.js";import"./Cross-CGUAC7UR.js";import"./Rectangle-CbH7LpLy.js";import"./Sector-BYMDXkI1.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
