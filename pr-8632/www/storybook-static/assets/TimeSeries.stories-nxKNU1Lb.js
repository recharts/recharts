import{R as e}from"./iframe-BkK7VNFN.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CP0TVFOl.js";import{R as h}from"./zIndexSlice-wOt-9KH5.js";import{C as g}from"./ComposedChart-LeChIPOF.js";import{L as x}from"./Line-yKODlB3X.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Ckpx3LYs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-AOnWlzkJ.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-HTGn8DDp.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-B0x_rJPO.js";import"./index-DIfSAXy0.js";import"./index-jNoJMVKX.js";import"./Layer-BK9u--09.js";import"./Text-DJffn9Uq.js";import"./ZIndexLayer-L9Bi0d3R.js";import"./Label-CBMUmlFh.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D1VH0RZE.js";import"./types-7XEwbhwH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-NeOQSCEn.js";import"./index-CAZi-9kt.js";import"./index-DvFPSxck.js";import"./axisSelectors-DJLlQ3FW.js";import"./RechartsWrapper-CZYzHFUz.js";import"./index-CS6ip2Ny.js";import"./fillDefinitions-pJ-Gmw4e.js";import"./CartesianChart-CClQ8-TR.js";import"./chartDataContext-Dtzd9Y17.js";import"./CategoricalChart-Cej6qlPe.js";import"./getRadiusAndStrokeWidthFromDot-Cn4Hxo5X.js";import"./Curve-xZC4wx5e.js";import"./step-n5zcHrU_.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D4lxWMk0.js";import"./dataEntryStyles-iew-NvQs.js";import"./ActivePoints-BYexD8oK.js";import"./Dot-AGQt8pR6.js";import"./activeStyles-DGj9PKED.js";import"./Symbols-C7pndFSW.js";import"./symbol-IsN-pySj.js";import"./ErrorBarContext-CViLC_nY.js";import"./SetGraphicalItem-Qigq_cxU.js";import"./ActiveShapeUtils--S4L1_8Y.js";import"./useEffectiveDataKey-C-WlaCmj.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bs0i9UeK.js";import"./Rectangle-Dn2-XRdb.js";import"./util-Dxo8gN5i.js";import"./Sector-CCfTJv1D.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
