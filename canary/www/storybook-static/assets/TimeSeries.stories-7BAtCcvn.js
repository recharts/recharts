import{R as e}from"./iframe-BM7weDHo.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-C-ExQ1Wv.js";import{R as h}from"./zIndexSlice-D1FBxgv-.js";import{C as g}from"./ComposedChart-d33goeI1.js";import{L as x}from"./Line-Bh37lvE1.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-C5hJ8f9e.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgEHPig9.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-CRxgDbos.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-Dc8_Cras.js";import"./index-iE6QB-Kl.js";import"./index-Ct1JNB_A.js";import"./Layer-SwOfpa2j.js";import"./Text-DOnwSn6b.js";import"./ZIndexLayer-k2fyCudG.js";import"./Label-CSS3b677.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B82vuvR8.js";import"./types-0SxcE29h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BWFRjKn-.js";import"./index-BV3rb3Ie.js";import"./index-OT8niHCP.js";import"./axisSelectors-DyQKVVRg.js";import"./RechartsWrapper-dRVjp4Gh.js";import"./index-BglS5sx6.js";import"./fillDefinitions-SjiVHOJ3.js";import"./CartesianChart-Cf2fOKNh.js";import"./chartDataContext-Cpx_pVvf.js";import"./CategoricalChart-DeDf4oEQ.js";import"./getRadiusAndStrokeWidthFromDot-B-OsD1AF.js";import"./Curve-CkppEGg3.js";import"./step-CMEBagM9.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CNCF7V8J.js";import"./dataEntryStyles-C0T4Q9jC.js";import"./ActivePoints-fBcp0A9q.js";import"./Dot-B-H3YTth.js";import"./activeStyles-CHr3ul7_.js";import"./Symbols-B0gCESyj.js";import"./symbol-GyXTtW4R.js";import"./ErrorBarContext-AVCmo4LK.js";import"./SetGraphicalItem-CU6KGWXI.js";import"./ActiveShapeUtils-CNZp0s79.js";import"./useEffectiveDataKey-RtPU85lU.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BWf1-ERd.js";import"./Rectangle-CeR7POMQ.js";import"./util-Dxo8gN5i.js";import"./Sector-BG_Kf1OT.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
