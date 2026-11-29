import{R as r}from"./iframe-CekOcZP8.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BpaDSsyX.js";import{S as p}from"./ScatterChart-BGH9McSa.js";import{C as d}from"./CartesianGrid-D3wWnsjQ.js";import{X as c}from"./XAxis-C5CS1NuP.js";import{Y as y}from"./YAxis-BxAyR-QU.js";import{S as h}from"./Scatter-Dy8rCaYx.js";import{E as e}from"./ErrorBar-B19Pwerx.js";import{T as u}from"./Tooltip-CeWWqb-g.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CYo7cc0c.js";import"./zIndexSlice-D9D_2f1H.js";import"./resolveDefaultProps-BWrW-IRs.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DAzy1m0j.js";import"./index-BnJu_FZR.js";import"./index-DRL4FF5f.js";import"./axisSelectors-Dpes7NFA.js";import"./polarAxisSelectors-CsWqGWux.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-N350MAYW.js";import"./index-C_J9lpAY.js";import"./index-DFBTtEvb.js";import"./renderedTicksSlice-CQQ6Sl1d.js";import"./index-BZ524oJn.js";import"./fillDefinitions-BCoQODNk.js";import"./CartesianChart-DC_hr9Ab.js";import"./chartDataContext--dr-CedO.js";import"./CategoricalChart-CdtHMHjF.js";import"./CartesianAxis-CFMn2lZW.js";import"./Layer-PDtSLnFK.js";import"./Text-BOHXrhQr.js";import"./ZIndexLayer-CgM6rRUd.js";import"./Label-BmTAxpyZ.js";import"./types-X6qrT8wD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-DqW4y9oC.js";import"./activeStyles-ByLiOl-h.js";import"./useAnimationId-D18zbABa.js";import"./Curve-fVB44drC.js";import"./step-CBsbh9FK.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CBe4UxMR.js";import"./Symbols-CZKmLKBW.js";import"./symbol-Hd65rckC.js";import"./ActiveShapeUtils-DWo3C2PV.js";import"./ErrorBarContext-F4EKKA2E.js";import"./SetGraphicalItem-BYVfRKVy.js";import"./useEffectiveDataKey-8c3N2H-e.js";import"./CSSTransitionAnimate-DGUc4diE.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-lzeI0ngW.js";import"./uniqBy-WHSN9AFR.js";import"./iteratee-s_O913z_.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DIJEhyRQ.js";import"./Rectangle-B_WG0n20.js";import"./Sector-BTKP3vtq.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
