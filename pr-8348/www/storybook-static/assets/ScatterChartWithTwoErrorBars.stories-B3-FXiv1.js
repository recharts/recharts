import{R as r}from"./iframe-BKzJYq-W.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-Dvxdf7mu.js";import{C as d}from"./CartesianGrid-C9tud4bQ.js";import{X as c}from"./XAxis-ClXglpUg.js";import{Y as y}from"./YAxis-CGcK6Uqy.js";import{S as h}from"./Scatter-BM-k-r10.js";import{E as e}from"./ErrorBar-Cgwhx_-c.js";import{T as u}from"./Tooltip-Diix3NJl.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BoOoUR1N.js";import"./zIndexSlice-Bo2HlutJ.js";import"./resolveDefaultProps-BIMyMRju.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-yiTYEzfK.js";import"./index-D7HQxCHJ.js";import"./index-C7W1XrGO.js";import"./axisSelectors-x0CyuCal.js";import"./polarAxisSelectors-7yx9JnvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DNmHDIPB.js";import"./index-5_1aJCaG.js";import"./index-By8azwus.js";import"./renderedTicksSlice-Csxlh0gh.js";import"./index-Dh4j0vFA.js";import"./fillDefinitions-DqvVngQI.js";import"./CartesianChart-DMI0DzFd.js";import"./chartDataContext-N59Z5MLt.js";import"./CategoricalChart-DrhCS5wr.js";import"./CartesianAxis-DAmhCyYu.js";import"./Layer-BNqmXayE.js";import"./Text-CoT8R03C.js";import"./ZIndexLayer-Coegzvj5.js";import"./Label-p7DKmrZY.js";import"./types-XdbnUFTu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-DmU12emx.js";import"./activeStyles-CPucStiH.js";import"./useAnimationId-a5POhm6p.js";import"./Curve-Bwe5Djvl.js";import"./step-BvoKZ1li.js";import"./path-BBMZd4YL.js";import"./tooltipContext-D-sKB6uG.js";import"./Symbols-CMYGifwq.js";import"./symbol-BXQMNO4w.js";import"./ActiveShapeUtils-GEJkyR7D.js";import"./ErrorBarContext-jN8iwbKI.js";import"./SetGraphicalItem-m30VPtuY.js";import"./useEffectiveDataKey-Dt60_L_z.js";import"./CSSTransitionAnimate-BHbIGGig.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-ClZJbInU.js";import"./uniqBy-DGnWOrvI.js";import"./iteratee-CHfn29vD.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CnQpGkjh.js";import"./Rectangle-54Nr-ctH.js";import"./Sector-CwCdx4c4.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
