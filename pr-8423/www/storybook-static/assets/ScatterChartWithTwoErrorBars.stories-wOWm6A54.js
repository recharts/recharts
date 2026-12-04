import{R as r}from"./iframe-h794G4Sj.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-DtuwKgCT.js";import{C as d}from"./CartesianGrid-Bg7wPc0r.js";import{X as c}from"./XAxis-B9e4GSpX.js";import{Y as y}from"./YAxis-Oaf1urWW.js";import{S as h}from"./Scatter-UPhBxG--.js";import{E as e}from"./ErrorBar-BDhZffw1.js";import{T as u}from"./Tooltip-BKXagAT-.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-m6iQ7cUB.js";import"./zIndexSlice-fa8JD1c9.js";import"./resolveDefaultProps-De7ErHWO.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BFpNA_gk.js";import"./index-BZ0Ccd3G.js";import"./index-DBGzGKlO.js";import"./axisSelectors-SSDbeytH.js";import"./polarAxisSelectors-BMHHxtCy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqT7rVOj.js";import"./index-CUkUjyeS.js";import"./index-Q5WUkjul.js";import"./renderedTicksSlice-D373awOc.js";import"./index-DD1DHM3v.js";import"./fillDefinitions-C6k7Ztsx.js";import"./CartesianChart-TpkrowFj.js";import"./chartDataContext-DAXHxWmA.js";import"./CategoricalChart-Cl_ShRLp.js";import"./CartesianAxis-DEns_wVK.js";import"./Layer-op-XsDsj.js";import"./Text-D1POLMSv.js";import"./ZIndexLayer-DZTbsFii.js";import"./Label-Cmvz8pQK.js";import"./types-DUcX0zXJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-D-UKgLz5.js";import"./activeStyles-D-M9lTY0.js";import"./useAnimationId-B8KuKJI3.js";import"./Curve-C2yn6o_B.js";import"./step-vZRgJBmN.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DqP1-TaJ.js";import"./Symbols-D0gQs-bd.js";import"./symbol-BTcFaYQk.js";import"./ActiveShapeUtils-iO6Nil77.js";import"./ErrorBarContext-fL-metzF.js";import"./SetGraphicalItem-CKGXrCVU.js";import"./useEffectiveDataKey-DNsSTqkn.js";import"./useZoomAwareAnimation-DJ8ZkwK1.js";import"./CSSTransitionAnimate-B_rDa6Nm.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-B5euwL7Q.js";import"./uniqBy-DwccZsX1.js";import"./iteratee-CouMBgJB.js";import"./isArguments-D_mRQkS-.js";import"./Cross-D1B54bXX.js";import"./Rectangle-BBTH01Ch.js";import"./Sector-BweeIVHd.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
