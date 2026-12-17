import{R as e}from"./iframe-l25xA_-Q.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BgFpB8C_.js";import{R as h}from"./zIndexSlice-DJs9DZNb.js";import{C as g}from"./ComposedChart-DEOu3Kx8.js";import{L as x}from"./Line-DnKh0mAD.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-dkNmT6Vl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9ppjGXT.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-BTl06NAI.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-B-ty8LzY.js";import"./index-B63a9zC6.js";import"./index-Dkz29XxM.js";import"./Layer-BTKKQllw.js";import"./Text-B7Zh-jnW.js";import"./ZIndexLayer-Brg8baS6.js";import"./Label-B2JfdqQ4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CRl2OgMo.js";import"./types-DGciVoIG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-1SMqkP4B.js";import"./index-D_VKHUi1.js";import"./index-CdaL8ncn.js";import"./axisSelectors-BdX5h_6K.js";import"./RechartsWrapper-RLsDUIUB.js";import"./index-BrmzQ4Qj.js";import"./fillDefinitions-BMX_xVYv.js";import"./CartesianChart-D71nIOnh.js";import"./chartDataContext-DysbXwxM.js";import"./CategoricalChart-BKySSQmv.js";import"./getMaxDotSize-CErGnpfH.js";import"./dataEntryStyles-D-IcUvbx.js";import"./Curve-5ulxLA78.js";import"./step-DWP2FplN.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C9cVYVIX.js";import"./ActivePoints-BiFcNyj_.js";import"./Dot-a6E9kAbn.js";import"./activeStyles-CCbPGDhH.js";import"./Symbols-L8HsEYFO.js";import"./symbol-DAvGlOoB.js";import"./ErrorBarContext-qkfxyG9y.js";import"./SetGraphicalItem-BZEiu7l3.js";import"./ActiveShapeUtils-CkepyH_t.js";import"./useEffectiveDataKey-DSz1yUNk.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B6U2v1Vc.js";import"./Rectangle-IkXxJMq_.js";import"./util-Dxo8gN5i.js";import"./Sector-ENPjrih9.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
