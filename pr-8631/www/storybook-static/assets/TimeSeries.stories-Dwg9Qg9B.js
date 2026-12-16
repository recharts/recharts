import{R as e}from"./iframe-Dh31czs8.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-Bu-qcOnH.js";import{R as h}from"./zIndexSlice-Cncxirpu.js";import{C as g}from"./ComposedChart-ByI8FoUn.js";import{L as x}from"./Line-CZBysvlP.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-DgC_t3Ul.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DabeLJm-.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-CKf4bBIo.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BB3xRarx.js";import"./index-CplniUvY.js";import"./index-DzbU_CvF.js";import"./Layer-ufzuMGC1.js";import"./Text-B7lon_CR.js";import"./ZIndexLayer-D7FFSK8c.js";import"./Label-BxCevU4H.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CN0275ul.js";import"./types-CKkI1pIs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BNvHqc5t.js";import"./index-BIPD9fTz.js";import"./index-ChT2v5CH.js";import"./axisSelectors-KGL8TKmb.js";import"./RechartsWrapper-B7jW5hXy.js";import"./index-BbI1azRp.js";import"./fillDefinitions-DHsapmJA.js";import"./CartesianChart-C-0VPOer.js";import"./chartDataContext-Cn0eG48r.js";import"./CategoricalChart-DxrIpqTy.js";import"./getRadiusAndStrokeWidthFromDot-Bf_pkTpz.js";import"./Curve-bJ1Cb21y.js";import"./step-Dief_dok.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D5jRYJXP.js";import"./dataEntryStyles-B0FAQ_6T.js";import"./ActivePoints-1zYPoINY.js";import"./Dot-NvPG_dBh.js";import"./activeStyles-CNrFOlax.js";import"./Symbols-CS4MaQsC.js";import"./symbol-5d2e4tlr.js";import"./ErrorBarContext-3VJB-m44.js";import"./SetGraphicalItem-CEqfDZOn.js";import"./ActiveShapeUtils-CEM184kn.js";import"./useEffectiveDataKey-Djl12xpd.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DWxvNSEz.js";import"./Rectangle-DKXox-q1.js";import"./util-Dxo8gN5i.js";import"./Sector-PNYo9Frk.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
