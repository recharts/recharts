import{R as r}from"./iframe-XS4B2g3a.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-Dh2o4vu4.js";import{C as d}from"./CartesianGrid-CkQ0fwZV.js";import{X as c}from"./XAxis-DI5iCR6E.js";import{Y as y}from"./YAxis-CehL9gsc.js";import{S as h}from"./Scatter-CJ2c8TGD.js";import{E as e}from"./ErrorBar-D6-C7xmT.js";import{T as u}from"./Tooltip-DjOLmNEp.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ZyHaY6GT.js";import"./zIndexSlice-C4iywRmo.js";import"./resolveDefaultProps-Cd_RTWlE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D_-egrGa.js";import"./index-Y9Rhs6rh.js";import"./index-BtgSxlWd.js";import"./axisSelectors-Bdp0vA1p.js";import"./polarAxisSelectors-bpLVCk5r.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8c5WlgpL.js";import"./index-h2bMB0Xn.js";import"./renderedTicksSlice-B7bzkb46.js";import"./index-iJW0u1vq.js";import"./fillDefinitions-BCkgSkxb.js";import"./CartesianChart-CziFnfJ6.js";import"./chartDataContext-wKuF9BEO.js";import"./CategoricalChart-CMqVDopo.js";import"./CartesianAxis-yib7gb_K.js";import"./tags-1ets24TJ.js";import"./Layer-lpzpwqMR.js";import"./Text-Jqds_VhH.js";import"./ZIndexLayer-CQ-T75kk.js";import"./Label-eY9KIBG0.js";import"./types-C0SV9NMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-NTIbzpIj.js";import"./tooltipContext-B1UNUEWT.js";import"./Curve-CxtfRtNX.js";import"./step-BHLmQqSW.js";import"./path-BBMZd4YL.js";import"./Symbols-BxLDHhHW.js";import"./symbol-IVdEWpxK.js";import"./ActiveShapeUtils-YfgdNiZD.js";import"./ErrorBarContext-BmcUYtrH.js";import"./activeStyles-BEIHVCM-.js";import"./useAnimationId-SPTr1Zip.js";import"./SetGraphicalItem-DfwV87hQ.js";import"./useEffectiveDataKey-GetV5F6X.js";import"./CSSTransitionAnimate-LnveaMHx.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-3YiKyArD.js";import"./Rectangle-BqAu19EB.js";import"./Sector-CAz3O7vk.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
