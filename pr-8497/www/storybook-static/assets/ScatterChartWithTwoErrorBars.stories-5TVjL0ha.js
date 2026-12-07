import{R as r}from"./iframe-DZfJTIw5.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-B0tVnflt.js";import{C as d}from"./CartesianGrid-CpJIfyhj.js";import{X as c}from"./XAxis-_3_5SKUf.js";import{Y as y}from"./YAxis-DmoDHip2.js";import{S as h}from"./Scatter-DoJcWMCA.js";import{E as e}from"./ErrorBar-D0jbnqYD.js";import{T as u}from"./Tooltip-B689odrR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BEpzi2wv.js";import"./zIndexSlice-D367QOeS.js";import"./resolveDefaultProps-VdIrAHVm.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DtDLN2J2.js";import"./index-C-BlHFhq.js";import"./index-Djj6N2wC.js";import"./axisSelectors-DQQ2XRDG.js";import"./polarAxisSelectors-9RuZC31O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bsd-0iIx.js";import"./index-BN7SKSKb.js";import"./index-CtNa1L9u.js";import"./renderedTicksSlice-BxobEBa_.js";import"./index-Cuoh9Zc5.js";import"./fillDefinitions-DZb5YOkT.js";import"./CartesianChart-zD24zNja.js";import"./chartDataContext-Bix_x1zR.js";import"./CategoricalChart-BCTl5kZt.js";import"./CartesianAxis-D6RAxW2s.js";import"./Layer-B8c99vFy.js";import"./Text-BQ0n2fZH.js";import"./ZIndexLayer-DUU0vSL6.js";import"./Label-QsOIE7RM.js";import"./types-Df2-yJs-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-C9umQAxh.js";import"./activeStyles-DXo_cwT8.js";import"./useAnimationId-CnkN0GWo.js";import"./Curve-Cvm_Dosf.js";import"./step-nHfyiVnw.js";import"./path-BBMZd4YL.js";import"./tooltipContext-JWS9-eXx.js";import"./Symbols-DgtzncYt.js";import"./symbol-DCpgrEzt.js";import"./ActiveShapeUtils-CCxREJgy.js";import"./ErrorBarContext-BMyx3_cT.js";import"./SetGraphicalItem-N1IQmC9t.js";import"./useEffectiveDataKey-LrghfKU9.js";import"./useZoomAwareAnimation-BiA7zD04.js";import"./CSSTransitionAnimate-dBz6m-Pp.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-8va201Xo.js";import"./uniqBy-CRMy7MOl.js";import"./iteratee-DhEQ_70a.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Fe_YVVmT.js";import"./Rectangle-FPaNB4Xd.js";import"./Sector-DXVzFlQW.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
