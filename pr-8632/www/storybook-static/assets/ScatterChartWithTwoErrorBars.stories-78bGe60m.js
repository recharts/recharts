import{R as r}from"./iframe-CZyZ8wS_.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-CxYsqlbp.js";import{C as d}from"./CartesianGrid-C4cQjquW.js";import{X as c}from"./XAxis-D884mzYD.js";import{Y as y}from"./YAxis-dzogw_Yg.js";import{S as h}from"./Scatter-fTTuewuH.js";import{E as e}from"./ErrorBar-BIxcrepj.js";import{T as u}from"./Tooltip-OoHJXf5x.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bn9QTvVu.js";import"./zIndexSlice-BZ7ZFN1r.js";import"./resolveDefaultProps-BB8o3ad9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CnmxjWJn.js";import"./index-CQlVf-sf.js";import"./index-DFKakMJO.js";import"./axisSelectors-cf5IMLqy.js";import"./polarAxisSelectors-_zBnptol.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BUeMGgY9.js";import"./index-CZz26Es_.js";import"./renderedTicksSlice-Bm6dR8G8.js";import"./index-BDv1Z9K1.js";import"./fillDefinitions-C5it9Ow4.js";import"./CartesianChart-CAKMIq4G.js";import"./chartDataContext-DkSBIlVR.js";import"./CategoricalChart-BeppuVs7.js";import"./CartesianAxis-CU0a9-k6.js";import"./tags-1ets24TJ.js";import"./Layer-D-7INz5M.js";import"./Text-ni5_IXoL.js";import"./ZIndexLayer-6qNU_XYv.js";import"./Label-BaVxptQl.js";import"./types-BpRVUJRP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles--j-KaJBe.js";import"./activeStyles-6VfbEI8m.js";import"./useAnimationId-Wv5vnsnN.js";import"./Curve-CgUnufh0.js";import"./step-D7m-HQWA.js";import"./path-BBMZd4YL.js";import"./tooltipContext-IYEsCMef.js";import"./Symbols-BEv7ZCyd.js";import"./symbol-DKe7SfrY.js";import"./ActiveShapeUtils-CjEskD6h.js";import"./ErrorBarContext-CF6fsgIZ.js";import"./SetGraphicalItem-yRtGXzr3.js";import"./useEffectiveDataKey-C3w0DE_Q.js";import"./CSSTransitionAnimate-BVqmAvPa.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BY3iHZ3P.js";import"./Rectangle-BhLcpfkQ.js";import"./Sector-C_TZE93f.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
