import{R as r}from"./iframe-CFz3XxIi.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-ES4qJMzI.js";import{S as p}from"./ScatterChart-JeLgb0dc.js";import{C as d}from"./CartesianGrid-D8XWX8dU.js";import{X as c}from"./XAxis-DKhWbPq2.js";import{Y as y}from"./YAxis-C9Fqw8X3.js";import{S as h}from"./Scatter-C7GOXAQa.js";import{E as e}from"./ErrorBar-BlRKif9g.js";import{T as u}from"./Tooltip-BNioBCNv.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-uxOT7Fu9.js";import"./zIndexSlice-DcOdJCFF.js";import"./resolveDefaultProps-DignaPzi.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Xi5HZpkf.js";import"./index-mgJbNfuc.js";import"./index-BnbZfij5.js";import"./axisSelectors-DvDNH-p_.js";import"./polarAxisSelectors-DhGKSWJp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dyg3k455.js";import"./index-C3v2LBYD.js";import"./index-DmWqShtL.js";import"./renderedTicksSlice-DGtTVD_8.js";import"./index-F4vUHq70.js";import"./fillDefinitions-BqeGUzQu.js";import"./CartesianChart-D6U18emK.js";import"./chartDataContext-C8jA4_nw.js";import"./CategoricalChart-DfHUms9A.js";import"./CartesianAxis-BpdNZYSI.js";import"./Layer-DX2_EdRe.js";import"./Text-Cy2aVMR_.js";import"./ZIndexLayer-S5FQWUTI.js";import"./Label-DNX4UgvP.js";import"./types-B9Aji4Dh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-nQT_r8ZF.js";import"./activeStyles-e3AZqyGv.js";import"./useAnimationId-b8Uq6vh3.js";import"./Curve-CLn2ebgz.js";import"./step-9iU2A5CZ.js";import"./path-BBMZd4YL.js";import"./tooltipContext-F7pLaBtK.js";import"./Symbols-CQc3xfHC.js";import"./symbol-CPLY1qtz.js";import"./ActiveShapeUtils-Cj3Kf7Nl.js";import"./ErrorBarContext-LaCUNn72.js";import"./SetGraphicalItem-Dxapk-En.js";import"./useEffectiveDataKey-Ds7Kq1Ok.js";import"./useZoomAwareAnimation-CMVkx_ne.js";import"./CSSTransitionAnimate-BohzDlQQ.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cd_U0SKp.js";import"./uniqBy-c2fIummw.js";import"./iteratee-EuBtGVgq.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BG17ScaL.js";import"./Rectangle-DwYh5XH2.js";import"./Sector-D9V2vhdo.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
