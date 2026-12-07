import{R as e}from"./iframe-BBMn1sxJ.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-nr-TMtuL.js";import{R as h}from"./zIndexSlice-BsYm3ca8.js";import{C as g}from"./ComposedChart-CI6aQ44V.js";import{L as x}from"./Line-1Tk7TO-4.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-B2-3Q3Bt.js";import{T as V}from"./Tooltip-DiZGpF8m.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1RmXFzF.js";import"./get-cmkoey9f.js";import"./CartesianAxis-7dXThshP.js";import"./Layer-Bky8oXn0.js";import"./Text-Cz9n4Zt4.js";import"./ZIndexLayer-CxD8YhiQ.js";import"./index-DCXpTumE.js";import"./index-CmARLYLX.js";import"./Label-kOCJotbI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BZAPUgQG.js";import"./redux-toolkit.esm-CazJxYIw.js";import"./types-B1lFUxwx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C9sIDMrY.js";import"./index-Cu_yUqPy.js";import"./index-BhEOFIYq.js";import"./isBuffer-4us00J3R.js";import"./axisSelectors-DK-i1GTJ.js";import"./RechartsWrapper-BsZdc5Cy.js";import"./index-BqcaAYTD.js";import"./fillDefinitions-CTa9QSD1.js";import"./CartesianChart-CE8V7v6N.js";import"./chartDataContext-BEM04aSA.js";import"./CategoricalChart-bIOYmOUA.js";import"./getRadiusAndStrokeWidthFromDot-CtnWAUZ-.js";import"./Curve-Dmmo_wNe.js";import"./step-Dw86NFZ0.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DmKgQHqK.js";import"./dataEntryStyles-C7d4Ga8I.js";import"./ActivePoints--plJf-15.js";import"./Dot-Ceklb5fv.js";import"./activeStyles-CkmBcNQE.js";import"./useAnimationId-DEBmBj8j.js";import"./Symbols-WtmLs2-E.js";import"./symbol-Clh_7XbM.js";import"./ErrorBarContext-CiUhG46Q.js";import"./SetGraphicalItem-DiduNBlw.js";import"./ActiveShapeUtils-EKLN1X_D.js";import"./useEffectiveDataKey-C1Ryc0Zq.js";import"./getUniqPayload-BFASjen-.js";import"./uniqBy-DRIwSCiT.js";import"./iteratee-mcCSx28o.js";import"./isArguments-D_mRQkS-.js";import"./Cross-2px88o0V.js";import"./Rectangle-C9-epCBJ.js";import"./util-Dxo8gN5i.js";import"./Sector-BVQLFJwN.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
