import{R as r}from"./iframe-DZDrvK1Y.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-BOzrL8vr.js";import{C as d}from"./CartesianGrid-C-Cr4T_5.js";import{X as c}from"./XAxis-D7lev62a.js";import{Y as y}from"./YAxis-JbW6nS5I.js";import{S as h}from"./Scatter-B6-gZtix.js";import{E as e}from"./ErrorBar-BmWOJMBh.js";import{T as u}from"./Tooltip-DeG1Q18b.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-sJd4hLh1.js";import"./zIndexSlice-M9ttmtYv.js";import"./resolveDefaultProps-gZDdDty1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbR9P35n.js";import"./index-DOAdxZIu.js";import"./index-CDhxNIcc.js";import"./axisSelectors-DSyEGM1L.js";import"./viewport-B_ptTlOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BzggtNDS.js";import"./index-BsVsIUvO.js";import"./renderedTicksSlice-Ciee5RmD.js";import"./index-W3y_eYZb.js";import"./fillDefinitions-CMD7IYRc.js";import"./CartesianChart-O4Iez95R.js";import"./chartDataContext-Cca0MUUv.js";import"./CategoricalChart-CzmtS6_o.js";import"./getTicks-Cr_BNLmP.js";import"./Text-Atd89saA.js";import"./ZIndexLayer-CTA7nHod.js";import"./CartesianAxis-BFhNJNHe.js";import"./tags-1ets24TJ.js";import"./Layer-QzFbAs49.js";import"./Label-DdB4EfG3.js";import"./types-OF_kbAfo.js";import"./zoomAnimationRegistry-Dg4yrkfi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-D4dlx2Ib.js";import"./tooltipContext-D585smKD.js";import"./Curve-3Fw4h0Gh.js";import"./step-87Npeaze.js";import"./path-BBMZd4YL.js";import"./Symbols-CgbP8c73.js";import"./symbol-hotfgpRx.js";import"./ActiveShapeUtils-DG7Y5s1H.js";import"./ErrorBarContext-DbgmGpPB.js";import"./activeRowSelectors-BXrhG8wd.js";import"./activeStyles-BPmpmTie.js";import"./useAnimationId-DOo5RkaZ.js";import"./SetGraphicalItem-BE9nfXjJ.js";import"./useEffectiveDataKey-BUxooJfo.js";import"./CSSTransitionAnimate-PiJ5eXMK.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-ClA__-xE.js";import"./Rectangle-CfhT5wHi.js";import"./Sector-GFRpETaq.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Dr as __namedExportsOrder,Sr as default};
