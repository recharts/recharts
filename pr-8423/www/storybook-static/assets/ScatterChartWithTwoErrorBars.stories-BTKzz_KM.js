import{R as r}from"./iframe-DhqV9gzv.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-D_yZkFxp.js";import{C as d}from"./CartesianGrid-u9yffdta.js";import{X as c}from"./XAxis-BpQGxk52.js";import{Y as y}from"./YAxis-D5_Akf7W.js";import{S as h}from"./Scatter-BSFlLkhS.js";import{E as e}from"./ErrorBar-1Y8zy3qY.js";import{T as u}from"./Tooltip-B6GC4HJ6.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Cjz9HYn3.js";import"./zIndexSlice-BhSFPFDD.js";import"./resolveDefaultProps-SRSzQmrH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BMPwvYrK.js";import"./index-BzivVu23.js";import"./index-DMeoVQ7A.js";import"./axisSelectors-DzjEyhHy.js";import"./polarAxisSelectors-CVXMRb-7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CeY19Axu.js";import"./index-KO7RjVC1.js";import"./index-BJWo88xO.js";import"./renderedTicksSlice-C0npLeuS.js";import"./index-4RSRugqe.js";import"./fillDefinitions-tGmg8hiY.js";import"./CartesianChart-0xIjC6fF.js";import"./chartDataContext-i2oHg9bg.js";import"./CategoricalChart--RpEgqDL.js";import"./CartesianAxis-ZNR-DmOJ.js";import"./Layer-DKYE9eq6.js";import"./Text-o_a5Yh88.js";import"./ZIndexLayer-Dsj6a1zr.js";import"./Label-vvPW8dR-.js";import"./types-BI-73Iye.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-QfBl_nmf.js";import"./activeStyles-IP6YB37F.js";import"./useAnimationId-Lvr85IUX.js";import"./Curve-B71uvI4m.js";import"./step-Xm2MI_oB.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BPRJzu3-.js";import"./Symbols-DrJqL7xv.js";import"./symbol-DnsBdN2V.js";import"./ActiveShapeUtils-D_peyJwU.js";import"./ErrorBarContext-BkfS7f99.js";import"./SetGraphicalItem-B7S5-U1k.js";import"./useEffectiveDataKey-SNy5LTjQ.js";import"./useZoomAwareAnimation-CAKZnMwt.js";import"./CSSTransitionAnimate-Bogp0PtT.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-hRTII99Q.js";import"./uniqBy-1y9XYxtC.js";import"./iteratee-Cb4RQX5e.js";import"./isArguments-D_mRQkS-.js";import"./Cross-ZL3iYZae.js";import"./Rectangle-Bb-W63Uu.js";import"./Sector-DkZG8DIV.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
