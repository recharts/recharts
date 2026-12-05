import{R as r}from"./iframe-CKzpIcaA.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-BHbZEw9b.js";import{C as d}from"./CartesianGrid-C5EADgPw.js";import{X as c}from"./XAxis-CM15sz2l.js";import{Y as y}from"./YAxis-Q81Vk6Q4.js";import{S as h}from"./Scatter-DbXX9It0.js";import{E as e}from"./ErrorBar-DOH1FqlD.js";import{T as u}from"./Tooltip-Cm2qYTwc.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bta207QB.js";import"./zIndexSlice-BFFvrBEM.js";import"./resolveDefaultProps-C80Vs8Qx.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BteBST18.js";import"./index-BZHCDgPF.js";import"./index-C6IfummJ.js";import"./axisSelectors-4uuCgAHd.js";import"./polarAxisSelectors-D2dMCdvi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B9zk4HP5.js";import"./index-c2HGr-uU.js";import"./index-DSrXLYXD.js";import"./renderedTicksSlice-C4Kq3qDt.js";import"./index-SnkriB8B.js";import"./fillDefinitions-DfGtLTtT.js";import"./CartesianChart-CVyQCBLw.js";import"./chartDataContext-B6E4yQd8.js";import"./CategoricalChart-Ccv8h0HF.js";import"./CartesianAxis-2qrL6_3C.js";import"./Layer-BrjAzaMC.js";import"./Text-FNxvR9n-.js";import"./ZIndexLayer-xJ_rTZjk.js";import"./Label-jDe5xnIx.js";import"./types-Du8LyIVi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CnrOLu9_.js";import"./activeStyles-Dd1FTbNU.js";import"./useAnimationId-CSsyanRF.js";import"./Curve-BXsRFBMP.js";import"./step-AkxXsWGC.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Bg0HclZT.js";import"./Symbols-urKgSk_C.js";import"./symbol-B1_mjVY4.js";import"./ActiveShapeUtils-CzjgSYrX.js";import"./ErrorBarContext-DTPM2tkl.js";import"./SetGraphicalItem-CxHAAqFH.js";import"./useEffectiveDataKey-opxeNu_m.js";import"./useZoomAwareAnimation-DnGGN54g.js";import"./CSSTransitionAnimate-CSKRyacH.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-CWleXd-1.js";import"./uniqBy-Djmc-4Kz.js";import"./iteratee-BZtvES_T.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CEPkBPq_.js";import"./Rectangle-C-HNPEyi.js";import"./Sector-QXP-Y03A.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
