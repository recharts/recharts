import{R as r}from"./iframe-s0_rf7DW.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-DAEkNlTQ.js";import{C as d}from"./CartesianGrid-57zQcBuQ.js";import{X as c}from"./XAxis-CQT3AvFN.js";import{Y as y}from"./YAxis-8CVfsKcU.js";import{S as h}from"./Scatter-CqyQRal7.js";import{E as e}from"./ErrorBar-DYD_46Rn.js";import{T as u}from"./Tooltip-BOksQlJB.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DO0f9c_t.js";import"./zIndexSlice-ClQZSm01.js";import"./resolveDefaultProps-BMPAgU1Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BFCeX3_I.js";import"./index-BDRz3qNv.js";import"./index-Cxc_-QFc.js";import"./axisSelectors-BoLTL0gn.js";import"./polarAxisSelectors-RRafStiz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CrYwCV7U.js";import"./index-mZIS-i6P.js";import"./renderedTicksSlice-CFVNfHf6.js";import"./index-DxxcpnVi.js";import"./fillDefinitions-BMcMykjQ.js";import"./CartesianChart-ILYAqc1h.js";import"./chartDataContext-DQuRaVoy.js";import"./CategoricalChart-CFh0YvgB.js";import"./CartesianAxis-Cz9CVMKx.js";import"./tags-1ets24TJ.js";import"./Layer-BI3ZjebK.js";import"./Text-C2IxLeCO.js";import"./ZIndexLayer-7z1IFK8v.js";import"./Label-BeCHlpuy.js";import"./types-DU8iLrzR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BxMnQaaZ.js";import"./tooltipContext-CZg8uLoX.js";import"./Curve-DRZECk9a.js";import"./step-Bgc8metr.js";import"./path-BBMZd4YL.js";import"./Symbols-B7D9V_vJ.js";import"./symbol-BDIP0fYt.js";import"./ActiveShapeUtils-CY3-kOUW.js";import"./ErrorBarContext-2Y3zQM6q.js";import"./activeStyles-B_hFqDL2.js";import"./useAnimationId-I-VaF6qS.js";import"./SetGraphicalItem-ZGG7Le43.js";import"./useEffectiveDataKey-DaDHvW15.js";import"./CSSTransitionAnimate-D3rlAMS0.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-4WYHDzSK.js";import"./Rectangle-C1QrYNsO.js";import"./Sector-BXv3CMe5.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
