import{R as e}from"./iframe-DY8fbp2p.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-D2_r9PW1.js";import{R as h}from"./zIndexSlice-CHr80L-O.js";import{C as g}from"./ComposedChart-BuxMX021.js";import{L as x}from"./Line-479r67oM.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-ON3umdy4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B4imLoeP.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DyyeKNrF.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-jQWXNEll.js";import"./index-DrchQ3Ny.js";import"./index-BRw1wiJR.js";import"./Layer-CAatq6FV.js";import"./Text-D8iXiSaA.js";import"./ZIndexLayer-BJL6Zq96.js";import"./Label-Bvf4uzog.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CD191nBs.js";import"./types-DVDMjIIY.js";import"./getTicks-CDKheLE7.js";import"./zoomAnimationRegistry-4vcW5GDL.js";import"./renderedTicksSlice-DJsKl0vq.js";import"./index-B0PfQ5ya.js";import"./index-B4lwobCe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-CccJIVkF.js";import"./RechartsWrapper-Lok6rbgj.js";import"./index-BFSlP9mQ.js";import"./fillDefinitions-B9ovOBWo.js";import"./CartesianChart-DVXcnvQw.js";import"./chartDataContext-Cs8YbyjY.js";import"./CategoricalChart-g0Lqq3jv.js";import"./once-Cymp7K-m.js";import"./Curve-D6N2FYXS.js";import"./step-BMoQwwm5.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BoOnU-aw.js";import"./dataEntryStyles-CP6MVNAk.js";import"./ActivePoints-7LwRdVYY.js";import"./Dot-FjBQOG-p.js";import"./Symbols-BUDBuxAH.js";import"./symbol-pD_qpC3d.js";import"./activeStyles-D0Trzsa_.js";import"./ErrorBarContext-DgOOTSXt.js";import"./SetGraphicalItem-CtG_j8Lq.js";import"./useIsDotOffScreen-DvzRMTAu.js";import"./ActiveShapeUtils-BuHVAYpD.js";import"./useEffectiveDataKey-BRNQHpBa.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-YBIV9usj.js";import"./Rectangle-D5QkrNzV.js";import"./util-Dxo8gN5i.js";import"./Sector-DJYaz5H8.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
