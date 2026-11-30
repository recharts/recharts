import{R as r}from"./iframe-DGpydBRS.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-DBDWRyxE.js";import{C as d}from"./CartesianGrid-D4zNkN7S.js";import{X as c}from"./XAxis-DSquEEJY.js";import{Y as y}from"./YAxis-CxhcPaD8.js";import{S as h}from"./Scatter-Z4V5VFd4.js";import{E as e}from"./ErrorBar-CKN_Ec8t.js";import{T as u}from"./Tooltip-0rpHVpYh.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CzvwkwrF.js";import"./zIndexSlice-CSfHXNZL.js";import"./resolveDefaultProps-DiMyXUkr.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-fCOynwQ0.js";import"./index-CWRM2hM6.js";import"./index-CsLNsi4p.js";import"./axisSelectors-CMM1iHSI.js";import"./polarAxisSelectors-B8sjy7Dp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bpjc8bNk.js";import"./index-C6jv6x9o.js";import"./index-Bt8X7UMl.js";import"./renderedTicksSlice-QrlVBCZA.js";import"./index-RmSVpRLj.js";import"./fillDefinitions-DMvLYfWA.js";import"./CartesianChart-CHsSdF_z.js";import"./chartDataContext-BRFzdDXM.js";import"./CategoricalChart-CStB4SO8.js";import"./CartesianAxis-wIJTfZXc.js";import"./Layer-Caipigic.js";import"./Text-CKNS-CXa.js";import"./ZIndexLayer-B9wln-bc.js";import"./Label-Cny6kGcP.js";import"./types-YXtUh4DU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-DwQoIkvM.js";import"./activeStyles-CLv-QTNf.js";import"./useAnimationId-CfwzM10p.js";import"./Curve-9BUG1fYM.js";import"./step-C4r9joge.js";import"./path-BBMZd4YL.js";import"./tooltipContext-Brrd3lfI.js";import"./Symbols-D6tgrxJM.js";import"./symbol-BkLbKY6F.js";import"./ActiveShapeUtils-BYH3ugyg.js";import"./ErrorBarContext-BhhQD29j.js";import"./SetGraphicalItem-DX1y49cD.js";import"./useEffectiveDataKey-xJjHDo4_.js";import"./CSSTransitionAnimate-BHE54Rg3.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Bpapr4NH.js";import"./uniqBy-D207ZKg5.js";import"./iteratee-qq-um3YR.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Bzj1AeCL.js";import"./Rectangle-Cp8htT9g.js";import"./Sector-BXjIfFRi.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Ar as __namedExportsOrder,Yr as default};
