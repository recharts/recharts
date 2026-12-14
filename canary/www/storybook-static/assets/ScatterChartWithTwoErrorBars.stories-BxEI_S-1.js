import{R as r}from"./iframe-DxueFOGf.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-DqAVddjm.js";import{C as d}from"./CartesianGrid-C-r7hM1H.js";import{X as c}from"./XAxis-BeYUpTIk.js";import{Y as y}from"./YAxis-CynHH8rn.js";import{S as h}from"./Scatter-DzEyQy1S.js";import{E as e}from"./ErrorBar-CazDjtIm.js";import{T as u}from"./Tooltip-DbY4Ndca.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C0AqXh33.js";import"./zIndexSlice-Cc4PJ5PC.js";import"./resolveDefaultProps-dGTS_NM8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B3vjW9_r.js";import"./index-BhOW4VvA.js";import"./index-DwtifDJV.js";import"./axisSelectors-BfqgbZix.js";import"./polarAxisSelectors-D4n0Qded.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-dDUsBNMm.js";import"./index-CwVGQ3OD.js";import"./renderedTicksSlice-Buzp1Ywv.js";import"./index-Zwpjsjb3.js";import"./fillDefinitions-qX0j1OWM.js";import"./CartesianChart-DB7WY-Tf.js";import"./chartDataContext-w8EGld68.js";import"./CategoricalChart-M7bVg0ey.js";import"./CartesianAxis-DG5AnAAx.js";import"./tags-1ets24TJ.js";import"./Layer-BMeBsdHd.js";import"./Text-CuCkdQbw.js";import"./ZIndexLayer-E_NshR2F.js";import"./Label-Cur1ZNyz.js";import"./types-8zdsZkSA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BwQmeYJb.js";import"./activeStyles-C-rP0oA5.js";import"./useAnimationId-DS28wYtT.js";import"./Curve-BZoMxkIa.js";import"./step-CnV8SYzy.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CX8MnYTD.js";import"./Symbols-D_-_WP7E.js";import"./symbol-C9C84BGk.js";import"./ActiveShapeUtils-817KIXNs.js";import"./ErrorBarContext-08N6Cu9c.js";import"./SetGraphicalItem-CZLa_QK8.js";import"./useEffectiveDataKey-UoSNt5Vy.js";import"./CSSTransitionAnimate-UrRbX4nh.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DhCnMvhR.js";import"./Rectangle-DkR7bwQl.js";import"./Sector-D4xpD5lz.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
