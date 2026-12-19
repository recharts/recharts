import{R as e}from"./iframe-BqLR4U_p.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DiG00HgZ.js";import{R as h}from"./zIndexSlice-C4CTaLXg.js";import{C as g}from"./ComposedChart-BkzFgYt7.js";import{L as x}from"./Line-Yjha-RXN.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-B3Raae-s.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BFJX902I.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-s3dumznX.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-Bq63FkI7.js";import"./index-B26JWaXE.js";import"./index-UUzx3xSb.js";import"./Layer-CfAtA66u.js";import"./Text-Cm8AZvF6.js";import"./ZIndexLayer-9HLtqZsX.js";import"./Label-CKacyjmh.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B9o8N87k.js";import"./types-BraAduyh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLkPvmB6.js";import"./index-CIsSf-Hu.js";import"./index-BC075J-c.js";import"./axisSelectors-k-N9Zcph.js";import"./RechartsWrapper-CaeK40gh.js";import"./index-5ip78uHL.js";import"./fillDefinitions-Dq1jfu72.js";import"./CartesianChart-wpXhVics.js";import"./chartDataContext-BqprnO6W.js";import"./CategoricalChart-BwHwH-9l.js";import"./getMaxDotSize-BWDe5XWM.js";import"./dataEntryStyles-DljlOK2K.js";import"./Curve-DfIbKj0Y.js";import"./step-owbv-bTR.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Ck64vs8A.js";import"./ActivePoints-D4n48oi4.js";import"./Dot-Cb9MxhQY.js";import"./Symbols-CUefs_kn.js";import"./symbol-BBYjcViH.js";import"./activeStyles-BFsiLvkc.js";import"./ErrorBarContext-DBZ7_qOa.js";import"./SetGraphicalItem-DAww3anf.js";import"./ActiveShapeUtils-CKsqTuC1.js";import"./useEffectiveDataKey-CYvuGQTM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CPgdCGvl.js";import"./Rectangle-DXjFsZ6Y.js";import"./util-Dxo8gN5i.js";import"./Sector-tzeJHe0d.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
