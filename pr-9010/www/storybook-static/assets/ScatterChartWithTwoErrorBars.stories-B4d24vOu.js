import{R as r}from"./iframe-DOFXBUHC.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-69isvDIY.js";import{C as d}from"./CartesianGrid-CBy2a1eD.js";import{X as c}from"./XAxis-CMHs6tXJ.js";import{Y as y}from"./YAxis-BOYoBhsd.js";import{S as h}from"./Scatter-Do6-XlrD.js";import{E as e}from"./ErrorBar-CbmmBLJ2.js";import{T as u}from"./Tooltip-CTI0zdvS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C3hf4TPu.js";import"./zIndexSlice-CRbPziY0.js";import"./resolveDefaultProps-C6UvMeQz.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C7KX7jYx.js";import"./index-BW89aQyO.js";import"./index-D5_-e1Oz.js";import"./axisSelectors-Qg4Mp-0P.js";import"./viewport-DXhPeylc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj70pP2N.js";import"./index-BSg0n_5S.js";import"./renderedTicksSlice-0rA5DK-n.js";import"./index-BNjXr2vn.js";import"./fillDefinitions-DtBPar-K.js";import"./CartesianChart-C5_HzZiC.js";import"./chartDataContext-xqTdmFEK.js";import"./CategoricalChart-CTgFpcTU.js";import"./getTicks-BC1GB_En.js";import"./Text-BwBxeqXo.js";import"./ZIndexLayer-DHoUqX5-.js";import"./CartesianAxis-Bd6ttHxq.js";import"./tags-1ets24TJ.js";import"./Layer-CWz3nSCI.js";import"./Label-Baf5i-rt.js";import"./types-ByodU_vx.js";import"./zoomAnimationRegistry-C6rfwx3T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-B2aTvo1A.js";import"./tooltipContext-ClQeWs49.js";import"./Curve-DrtDPutl.js";import"./step-CmhrrOkn.js";import"./path-BBMZd4YL.js";import"./Symbols-C8KMTkE2.js";import"./symbol-RmSAtndt.js";import"./ActiveShapeUtils-aK8Q3Fth.js";import"./ErrorBarContext-bU43SUoB.js";import"./activeRowSelectors-B5QydLa5.js";import"./activeStyles-DpOhk2Cj.js";import"./useAnimationId-bDF2df1P.js";import"./SetGraphicalItem-DC1lCmSE.js";import"./useEffectiveDataKey-pxhFCUx2.js";import"./CSSTransitionAnimate-DNTWgOoH.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-AYb4Heth.js";import"./Rectangle-DiIIumQ8.js";import"./Sector-C1cOcRIy.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
