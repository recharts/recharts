import{R as r}from"./iframe-ssB97VFy.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-Swog3-tO.js";import{S as p}from"./ScatterChart-B7xJiaFk.js";import{C as d}from"./CartesianGrid-kwOH49HA.js";import{X as c}from"./XAxis-DXICTPjs.js";import{Y as y}from"./YAxis-pi51liIP.js";import{S as h}from"./Scatter-B2d7ur7L.js";import{E as e}from"./ErrorBar-ClfYqxX1.js";import{T as u}from"./Tooltip-WMnJDMdS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-qpoBbeFm.js";import"./zIndexSlice-BkO4yXRr.js";import"./resolveDefaultProps-DcB6GwQ6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Ds3ReRGE.js";import"./index-Bsi0CGWt.js";import"./index-Gd4s83dS.js";import"./axisSelectors-B0pxib0x.js";import"./polarAxisSelectors-yumvlOGB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLxxagxu.js";import"./index-CW4bITkp.js";import"./index-D7LyjAzI.js";import"./renderedTicksSlice-BWDMZWGR.js";import"./index-B0XWVeAJ.js";import"./fillDefinitions-CH-m7UPh.js";import"./CartesianChart-DS-UIAog.js";import"./chartDataContext-C04wYlJL.js";import"./CategoricalChart-Dh8e4vAZ.js";import"./CartesianAxis-GzhIEFj6.js";import"./Layer-D_lzSiMM.js";import"./Text-E0iqMDcP.js";import"./ZIndexLayer-BuQWJSVb.js";import"./Label-qRv1ypnL.js";import"./types-z0NGm46m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CVmW7y1P.js";import"./activeStyles-QTzZtqU-.js";import"./useAnimationId-70lPX6YO.js";import"./Curve-DXB4rF10.js";import"./step-C-eDu2Lk.js";import"./path-BBMZd4YL.js";import"./tooltipContext-ChUGbQkQ.js";import"./Symbols-D_2zklx5.js";import"./symbol-CQ1aJk3H.js";import"./ActiveShapeUtils-7rjTbeaE.js";import"./ErrorBarContext-DKewM9a9.js";import"./SetGraphicalItem-81L1GKna.js";import"./useEffectiveDataKey-BoqzQC4u.js";import"./useZoomAwareAnimation-C-dun3rJ.js";import"./CSSTransitionAnimate-BwITjmlD.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Dkmna_kS.js";import"./uniqBy-p6M3qZpq.js";import"./iteratee-CbgUdRWp.js";import"./isArguments-D_mRQkS-.js";import"./Cross-C90Vz36B.js";import"./Rectangle-D85du6Ul.js";import"./Sector-CDAJ-ZVc.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
