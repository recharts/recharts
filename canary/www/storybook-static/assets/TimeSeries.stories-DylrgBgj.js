import{R as e}from"./iframe-LJm_XL5x.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-D_RxHks4.js";import{R as h}from"./zIndexSlice-6rLKyanl.js";import{C as g}from"./ComposedChart-BZkmuiPG.js";import{L as x}from"./Line-DI5_kghU.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Ct-D-ABt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca4pVK7J.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-9nOCHKVh.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-CkMArQBO.js";import"./index-Dye4ps4i.js";import"./index-78ZqCwxm.js";import"./Layer-CDI8KSGp.js";import"./Text-CjgnWT2l.js";import"./ZIndexLayer-B7D9Ohhg.js";import"./Label-RWzVirRW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-RiOZSGh0.js";import"./types-D7w6TygR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CQ346f-M.js";import"./index-6M-Wf7MQ.js";import"./index-C7gxXl5e.js";import"./axisSelectors-BS-XHQ3q.js";import"./RechartsWrapper-NRLibnW_.js";import"./index-DPl4MXck.js";import"./fillDefinitions-B3dkZxs5.js";import"./CartesianChart-BzTHTi0N.js";import"./chartDataContext-Bdn8FCFQ.js";import"./CategoricalChart-BQ_tS3Bp.js";import"./getRadiusAndStrokeWidthFromDot-DtVWIprs.js";import"./Curve-CZ7gvxYc.js";import"./step-DzcC7qAj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CogZaPwI.js";import"./dataEntryStyles-sLMHSwFd.js";import"./ActivePoints-CJVSbOUu.js";import"./Dot-2o6NG4JT.js";import"./activeStyles-BPUmxxEl.js";import"./Symbols-CKf5cCf5.js";import"./symbol-CCupY1QW.js";import"./ErrorBarContext-Bg-KNBEr.js";import"./SetGraphicalItem-ChCFU5uJ.js";import"./ActiveShapeUtils-CvjVjMX5.js";import"./useEffectiveDataKey-rPNB9WhR.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-JcOZGm_r.js";import"./Rectangle-c06MnXFA.js";import"./util-Dxo8gN5i.js";import"./Sector-BkntExYD.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
