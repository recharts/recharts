import{R as r}from"./iframe-Bhv6Ivh7.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-Swog3-tO.js";import{S as p}from"./ScatterChart-vWTNhPki.js";import{C as d}from"./CartesianGrid-D2oYkpx9.js";import{X as c}from"./XAxis-Dcx-PX5p.js";import{Y as y}from"./YAxis-Dslsy9w_.js";import{S as h}from"./Scatter-ucxs7F6q.js";import{E as e}from"./ErrorBar-BwtDINdF.js";import{T as u}from"./Tooltip-CHFu3Kno.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-n7CwVPln.js";import"./zIndexSlice-BGSrxzSL.js";import"./resolveDefaultProps-Tf2BE905.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BGvj3TY7.js";import"./index-C3D7TXBy.js";import"./index-CHwuv0yx.js";import"./axisSelectors-Dm9VYkR7.js";import"./polarAxisSelectors-Cru3LNIP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DflXTVq6.js";import"./index-CeZtjNrb.js";import"./index-B9u6GPar.js";import"./renderedTicksSlice-DaEfy1Xx.js";import"./index-4biOgprN.js";import"./fillDefinitions-Ny-dxqLg.js";import"./CartesianChart-dY9s-Snj.js";import"./chartDataContext-DGESNEbp.js";import"./CategoricalChart-CU7aXLtC.js";import"./CartesianAxis-D0GMwyVk.js";import"./Layer-BbisCJki.js";import"./Text-D09zj_Nf.js";import"./ZIndexLayer-DjHEC3xF.js";import"./Label-vTO5h2mE.js";import"./types-PXk-_FJK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CXtKz3Gs.js";import"./activeStyles-2a5MoTqI.js";import"./useAnimationId-ChmYqMUR.js";import"./Curve-Btivpzec.js";import"./step-BXPUqF_9.js";import"./path-BBMZd4YL.js";import"./tooltipContext-DsQcwRcC.js";import"./Symbols-CMIaj3RX.js";import"./symbol-Cg9NAZdQ.js";import"./ActiveShapeUtils-GVehEF75.js";import"./ErrorBarContext-gGiA9tf6.js";import"./SetGraphicalItem-Dr1MNmyO.js";import"./useEffectiveDataKey-CcQwfML6.js";import"./useZoomAwareAnimation-D5YwYzFV.js";import"./CSSTransitionAnimate-CLKalhjM.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-CFSTuOwk.js";import"./uniqBy-Bj8GhknM.js";import"./iteratee-CPFGkPSJ.js";import"./isArguments-D_mRQkS-.js";import"./Cross-iJEzdWhk.js";import"./Rectangle-Dve_VHES.js";import"./Sector-BNi_y7qg.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
