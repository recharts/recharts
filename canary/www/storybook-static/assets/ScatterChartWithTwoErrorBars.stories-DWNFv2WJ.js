import{R as r}from"./iframe-DVtU0N0E.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-CgSsIbpl.js";import{C as d}from"./CartesianGrid-DF5hwD-F.js";import{X as c}from"./XAxis-Dq-K3ovz.js";import{Y as y}from"./YAxis-C7__K7Cx.js";import{S as h}from"./Scatter-DDAWqD__.js";import{E as e}from"./ErrorBar-B5imt9UJ.js";import{T as u}from"./Tooltip-CJdz6d0T.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DwftD5Dh.js";import"./zIndexSlice-BK7d0DpW.js";import"./resolveDefaultProps-n2izV-fN.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DLRu6B22.js";import"./index-D1RFq_Cz.js";import"./index-BpUdN7xy.js";import"./axisSelectors-mY6oKJUw.js";import"./polarAxisSelectors-C0J0ynjw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-shtQwRm1.js";import"./index-C99k9CkK.js";import"./index-SEgGOxdc.js";import"./renderedTicksSlice-x4VcD6RQ.js";import"./index-Cm-iD8rG.js";import"./fillDefinitions-B2u_letr.js";import"./CartesianChart-CTw6XB28.js";import"./chartDataContext--iOCIHT8.js";import"./CategoricalChart-jvisCXas.js";import"./CartesianAxis-COHsW-qB.js";import"./Layer-CGG1RLmj.js";import"./Text-CwD9qAIi.js";import"./ZIndexLayer-CB56HWwt.js";import"./Label-CeiAtsZo.js";import"./types-BGil_Wxb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-BUgymvcQ.js";import"./activeStyles-DxJh8bvb.js";import"./useAnimationId-KA_PVeZZ.js";import"./Curve-B001YDgo.js";import"./step-DTegPhCu.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BTB0eNBl.js";import"./Symbols-cB012Emw.js";import"./symbol-BukDrgRs.js";import"./ActiveShapeUtils-Wvw6u__J.js";import"./ErrorBarContext-D2en7b6S.js";import"./SetGraphicalItem-CFz_Ld5z.js";import"./useEffectiveDataKey-Dxumv4aj.js";import"./CSSTransitionAnimate-BXDgX8ml.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-8J-MzOez.js";import"./uniqBy-CBFhfsOj.js";import"./iteratee-B6mRCVqg.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Ch4NEk_v.js";import"./Rectangle-BV2TPOOd.js";import"./Sector-56W3seHV.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
