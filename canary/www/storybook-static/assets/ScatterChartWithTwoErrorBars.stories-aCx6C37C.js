import{R as r}from"./iframe-BUCaaPwV.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-DP4ymGcd.js";import{C as d}from"./CartesianGrid-j9hfqTxd.js";import{X as c}from"./XAxis-dm4lZsU9.js";import{Y as y}from"./YAxis-DX0_kuT_.js";import{S as h}from"./Scatter-CXX-Li7V.js";import{E as e}from"./ErrorBar-6n607d0e.js";import{T as u}from"./Tooltip-DNTfHIiS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CGEVyI3L.js";import"./zIndexSlice-DhTIWN_q.js";import"./resolveDefaultProps-D-IX_e05.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-PMI8xjNM.js";import"./index-BaxmhJKU.js";import"./index-C7dgTIL3.js";import"./axisSelectors-DLpUDzzi.js";import"./polarAxisSelectors-BY038PlH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CjJv0Pvn.js";import"./index-Cr3Wxoqe.js";import"./index-C9AsCQ_G.js";import"./renderedTicksSlice-DldHbocl.js";import"./index-B59ujjCG.js";import"./fillDefinitions-DvPuhSGg.js";import"./CartesianChart-qPCjrcs_.js";import"./chartDataContext-DDSeeurb.js";import"./CategoricalChart-C0woF-xG.js";import"./CartesianAxis-BgRe4vm_.js";import"./Layer-GAfpz1rX.js";import"./Text-nbccyvPv.js";import"./ZIndexLayer-Bz-3rI6H.js";import"./Label-BxD6yuJn.js";import"./types-By6VhsdR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CnvWZMMW.js";import"./activeStyles-CjjQsZxQ.js";import"./useAnimationId-Br1QCPeJ.js";import"./Curve-C-i1JEvJ.js";import"./step-M4NNv8gf.js";import"./path-BBMZd4YL.js";import"./tooltipContext-MD7ufZPv.js";import"./Symbols-5qe0FIQQ.js";import"./symbol-CTKvvtw8.js";import"./ActiveShapeUtils-73ig06lN.js";import"./ErrorBarContext-u7ewWb3i.js";import"./SetGraphicalItem-BuUJ-Yta.js";import"./useEffectiveDataKey-Bu1JGuRw.js";import"./useZoomAwareAnimation-DcDDLgyI.js";import"./CSSTransitionAnimate-3gc4rMtM.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Bw4VBuTZ.js";import"./uniqBy-B6NfA7mP.js";import"./iteratee-B-oEC0wI.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DUc6WDKX.js";import"./Rectangle-UlLxfJdQ.js";import"./Sector-CRTKAbE8.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
