import{R as r}from"./iframe-BYw1vQXE.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-DAusglOi.js";import{C as d}from"./CartesianGrid-DNM-mH1I.js";import{X as c}from"./XAxis-DvaNBfvP.js";import{Y as y}from"./YAxis-Bh1-84hh.js";import{S as h}from"./Scatter-HQef9FkP.js";import{E as e}from"./ErrorBar-D7FMVQJY.js";import{T as u}from"./Tooltip-BLw4o4nO.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CBQAwB35.js";import"./zIndexSlice-BiuY3UCH.js";import"./resolveDefaultProps-C2Iii6Xr.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-uo27zjqU.js";import"./index-DPRN1u_1.js";import"./index-DDqXG5RE.js";import"./axisSelectors-YWnrHoUe.js";import"./polarAxisSelectors-B9oF3Mov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CwzVd2il.js";import"./index-BVT4pf0j.js";import"./index-C0OyPTz2.js";import"./renderedTicksSlice-DbQlfvxb.js";import"./index-BZxXaJzV.js";import"./fillDefinitions-C-EPq_FB.js";import"./CartesianChart-DDMlKWLO.js";import"./chartDataContext-B-Ycm7Px.js";import"./CategoricalChart-BIDPcgSM.js";import"./CartesianAxis-CeaxSTqW.js";import"./Layer-CYxANzaP.js";import"./Text-DNo-lGGk.js";import"./ZIndexLayer-C19kR_lf.js";import"./Label-CaQT8rnQ.js";import"./types--0kwafPt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-CuFbejt8.js";import"./activeStyles-COisyOAW.js";import"./useAnimationId-Bx_BE1g1.js";import"./Curve-BSF928yP.js";import"./step-BISYuuTh.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DjJeY_WD.js";import"./Symbols-CQAYP1ur.js";import"./symbol-D9IRPnlK.js";import"./ActiveShapeUtils-DPKHGza7.js";import"./ErrorBarContext-iBXzlKYg.js";import"./SetGraphicalItem-CKRf7jAC.js";import"./useEffectiveDataKey-peqDNkXf.js";import"./useZoomAwareAnimation-x35nlkqy.js";import"./CSSTransitionAnimate-DUiZlbGG.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-CIteND0-.js";import"./uniqBy-DcQps1l7.js";import"./iteratee-ODMOedLN.js";import"./isArguments-yB-y1yaH.js";import"./Cross-B9ab-baO.js";import"./Rectangle-bm7EZpPL.js";import"./Sector-BRzYESet.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Sr as __namedExportsOrder,Ar as default};
