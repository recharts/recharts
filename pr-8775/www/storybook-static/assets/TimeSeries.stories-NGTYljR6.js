import{R as e}from"./iframe-BMaSlBqH.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DrV0iSUP.js";import{R as h}from"./zIndexSlice-BdJPpV6C.js";import{C as g}from"./ComposedChart-CuwSUnc4.js";import{L as x}from"./Line-CXAhfEYz.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-DOU2WU7w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cvtg2fCr.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-EXg5IQ_s.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-gGxiL5QF.js";import"./index-CGLaPiLS.js";import"./index-BuFYIQOa.js";import"./Layer-DPU6ij2L.js";import"./Text-BTdnCmSc.js";import"./ZIndexLayer-BUNvczRu.js";import"./Label-PRyCiySd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DpMj2chk.js";import"./types-BSkTEAQV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Fivsf8I7.js";import"./index-k9EFS2Xn.js";import"./index-CRI1b6ef.js";import"./axisSelectors-7glOAHh5.js";import"./RechartsWrapper-DZinUeEs.js";import"./index-BV0zvuB0.js";import"./fillDefinitions-DuJjL5LP.js";import"./CartesianChart-DSByHnr1.js";import"./chartDataContext-BfSwShES.js";import"./CategoricalChart-CAwl6btJ.js";import"./once-Cymp7K-m.js";import"./Curve-B-dDPssG.js";import"./step-DSstawU8.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-1rAjWHZq.js";import"./useAnimationId-BNeCv6Sp.js";import"./dataEntryStyles-Ds7DtD-N.js";import"./ActivePoints-DVydBgTT.js";import"./Dot-CTJjDk8P.js";import"./Symbols-BtEKL0aV.js";import"./symbol-DxJVzLq_.js";import"./activeStyles-hAU8Qw_o.js";import"./ErrorBarContext-D9_P9ZX_.js";import"./SetGraphicalItem-CKRZG9fB.js";import"./useIsDotOffScreen-C-41E0pb.js";import"./ActiveShapeUtils-D4ArpX6b.js";import"./useEffectiveDataKey-DQ9vzGsM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DjZH-0k2.js";import"./Rectangle-Bz9PjttX.js";import"./util-Dxo8gN5i.js";import"./Sector-BTtLZN5m.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
