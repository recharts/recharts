import{R as e}from"./iframe-ZTG7ap6n.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-B4AFT88x.js";import{R as h}from"./zIndexSlice-BssF6Gob.js";import{C as g}from"./ComposedChart-qjHcsaec.js";import{L as x}from"./Line-BcRxdV7-.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BmSJkNdf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JYWrMGEv.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DOYTs9_U.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-RZJtF3TN.js";import"./index-DLufCLUO.js";import"./index-CEAUz9EW.js";import"./Layer-hwCODUu4.js";import"./Text-CG0LXfsh.js";import"./ZIndexLayer-DGzcFmx5.js";import"./Label-CB9Rl9MT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BYGASpwF.js";import"./types-TnVxg3ou.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CTmc1A8J.js";import"./index-BA6iOq-6.js";import"./index-CdzbMHYg.js";import"./axisSelectors-BN_YjZJc.js";import"./RechartsWrapper-CCyE-Kce.js";import"./index-CK8RYgqQ.js";import"./fillDefinitions-hRAMu3Kw.js";import"./CartesianChart-vv4_9jbw.js";import"./chartDataContext-DQr541se.js";import"./CategoricalChart-CVjMb7Bk.js";import"./getRadiusAndStrokeWidthFromDot-DkU5eemH.js";import"./Curve-Dry5U0vR.js";import"./step-CDYtnyIC.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CdBnyWtP.js";import"./dataEntryStyles-B80Jugb1.js";import"./ActivePoints-DFRGKqZm.js";import"./Dot-Cod5GJXJ.js";import"./activeStyles-CPT5cIRD.js";import"./Symbols-MHhATWkf.js";import"./symbol-DssWsUDU.js";import"./ErrorBarContext-CAPKajp4.js";import"./SetGraphicalItem-CBkNWGyy.js";import"./ActiveShapeUtils-DZMg2xLd.js";import"./useEffectiveDataKey-CHp3vEbs.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BJExOnxQ.js";import"./Rectangle-BIefUUgC.js";import"./util-Dxo8gN5i.js";import"./Sector-DD9fEVLE.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
